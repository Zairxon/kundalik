-- Общий список продуктов Kundalik (Supabase-проект Baydarka). Таблицы закрыты, доступ только через три функции.
create table public.kundalik_fam (
  id bigint generated always as identity primary key,
  hash text not null unique,
  seq bigint not null default 0,
  created timestamptz not null default now()
);
create table public.kundalik_member (
  fam bigint not null references public.kundalik_fam(id) on delete cascade,
  dev text not null,
  name text not null,
  seen timestamptz not null default now(),
  primary key (fam, dev)
);
create table public.kundalik_item (
  fam bigint not null references public.kundalik_fam(id) on delete cascade,
  id text not null,
  d jsonb not null,
  who text not null,
  ver bigint not null,
  primary key (fam, id)
);
create index kundalik_item_ver on public.kundalik_item (fam, ver);
alter table public.kundalik_fam enable row level security;
alter table public.kundalik_member enable row level security;
alter table public.kundalik_item enable row level security;
revoke all on public.kundalik_fam, public.kundalik_member, public.kundalik_item from anon, authenticated;

create function public.kundalik_hash(p text) returns text language sql immutable set search_path = '' as
$$ select encode(sha256(convert_to('kundalik:' || upper(regexp_replace(coalesce(p, ''), '[^A-Za-z0-9]', '', 'g')), 'UTF8')), 'hex') $$;

-- новый общий список; код знает только создатель, в базе лежит его хеш
create function public.kundalik_create() returns jsonb language plpgsql security definer set search_path = '' as $$
declare a text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; b bytea; c text := '';
begin
  if (select count(*) from public.kundalik_fam where created > now() - interval '1 hour') >= 100 then
    return jsonb_build_object('err', 'busy');
  end if;
  while length(c) < 10 loop
    b := extensions.gen_random_bytes(1);
    if get_byte(b, 0) < 248 then c := c || substr(a, get_byte(b, 0) % 31 + 1, 1); end if;
  end loop;
  insert into public.kundalik_fam (hash) values (public.kundalik_hash(c));
  return jsonb_build_object('code', c);
end $$;

-- отдать свои изменения и получить чужие после p_since
create function public.kundalik_sync(p_code text, p_dev text, p_name text, p_since bigint, p_items jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare f public.kundalik_fam; nm text := left(btrim(coalesce(p_name, '')), 30); n int := 0; x jsonb;
begin
  if p_dev is null or p_dev !~ '^[A-Za-z0-9_-]{6,40}$' or nm = '' then return jsonb_build_object('err', 'bad'); end if;
  if jsonb_typeof(coalesce(p_items, '[]')) <> 'array' or jsonb_array_length(coalesce(p_items, '[]')) > 300 then return jsonb_build_object('err', 'bad'); end if;
  select * into f from public.kundalik_fam where hash = public.kundalik_hash(p_code);
  if not found then return jsonb_build_object('err', 'code'); end if;
  if not exists (select 1 from public.kundalik_member where fam = f.id and dev = p_dev)
     and (select count(*) from public.kundalik_member where fam = f.id) >= 20 then return jsonb_build_object('err', 'full'); end if;
  insert into public.kundalik_member as m (fam, dev, name) values (f.id, p_dev, nm)
    on conflict (fam, dev) do update set name = excluded.name, seen = now()
    where m.name <> excluded.name or m.seen < now() - interval '1 minute';
  if jsonb_array_length(coalesce(p_items, '[]')) > 0 then
    select * into f from public.kundalik_fam where id = f.id for update;
    for x in select value from jsonb_array_elements(p_items) loop
      if jsonb_typeof(x -> 'd') is distinct from 'object' or coalesce(x ->> 'id', '') !~ '^[A-Za-z0-9_-]{1,40}$' or length((x -> 'd')::text) > 600 then continue; end if;
      if not exists (select 1 from public.kundalik_item where fam = f.id and id = x ->> 'id')
         and (select count(*) from public.kundalik_item where fam = f.id) >= 1000 then continue; end if;
      n := n + 1;
      insert into public.kundalik_item (fam, id, d, who, ver) values (f.id, x ->> 'id', x -> 'd', nm, f.seq + n)
        on conflict (fam, id) do update set d = excluded.d, who = excluded.who, ver = excluded.ver;
    end loop;
    update public.kundalik_fam set seq = seq + n where id = f.id returning * into f;
  end if;
  return jsonb_build_object('seq', f.seq,
    'items', (select coalesce(jsonb_agg(jsonb_build_object('id', i.id, 'd', i.d, 'who', i.who) order by i.ver), '[]') from public.kundalik_item i where i.fam = f.id and i.ver > coalesce(p_since, 0) and i.ver <= f.seq),
    'members', (select coalesce(jsonb_agg(m.name order by m.name), '[]') from public.kundalik_member m where m.fam = f.id));
end $$;

-- выйти; последний участник удаляет список
create function public.kundalik_leave(p_code text, p_dev text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare i bigint;
begin
  select id into i from public.kundalik_fam where hash = public.kundalik_hash(p_code) for update;
  if not found then return jsonb_build_object('ok', true); end if;
  delete from public.kundalik_member where fam = i and dev = p_dev;
  if not exists (select 1 from public.kundalik_member where fam = i) then delete from public.kundalik_fam where id = i; end if;
  return jsonb_build_object('ok', true);
end $$;

revoke all on function public.kundalik_hash(text), public.kundalik_create(), public.kundalik_sync(text, text, text, bigint, jsonb), public.kundalik_leave(text, text) from public, anon, authenticated;
grant execute on function public.kundalik_create(), public.kundalik_sync(text, text, text, bigint, jsonb), public.kundalik_leave(text, text) to anon;
