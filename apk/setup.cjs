// Правит сгенерированный `cap add android`: подпись постоянным ключом, номер сборки, портретная ориентация.
const fs = require('fs'), path = require('path');
const A = path.join(__dirname, 'android');
function patch(rel, fn) {
  const f = path.join(A, rel); const s = fs.readFileSync(f, 'utf8'); const n = fn(s);
  if (n === s) throw new Error('не удалось изменить ' + rel);
  fs.writeFileSync(f, n); console.log('patched', rel);
}
const must = (s, a, b) => { if (!s.includes(a)) throw new Error('нет фрагмента: ' + a); return s.replace(a, b); };
patch('app/build.gradle', (s) => {
  s = s.replace(/versionCode\s+\d+/, "versionCode System.getenv('APK_BUILD') ? System.getenv('APK_BUILD').toInteger() : 1");
  s = s.replace(/versionName\s+"[^"]*"/, "versionName System.getenv('APK_VERSION') ?: '1.0.0'");
  s = must(s, 'buildTypes {', "signingConfigs {\n        release {\n            storeFile file('kundalik.keystore')\n            storePassword System.getenv('KS_PASS')\n            keyAlias 'kundalik'\n            keyPassword System.getenv('KS_PASS')\n        }\n    }\n    buildTypes {");
  s = must(s, 'minifyEnabled false', 'signingConfig signingConfigs.release\n            minifyEnabled false');
  return s;
});
patch('app/src/main/AndroidManifest.xml', (s) => must(s, '<activity', '<activity\n            android:screenOrientation="portrait"'));
// Напоминания точно в срок и копия в папку Documents (на Android 10 и старше нужно разрешение на запись).
patch('app/src/main/AndroidManifest.xml', (s) => {
  s = must(s, '<application', '<application\n        android:requestLegacyExternalStorage="true"');
  return must(s, '</manifest>', `    <uses-permission android:name="android.permission.USE_EXACT_ALARM" />
    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" android:maxSdkVersion="32" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="29" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="29" />
</manifest>`);
});
// Белый значок «колокольчик» для строки состояния.
const dr = path.join(A, 'app/src/main/res/drawable'); fs.mkdirSync(dr, { recursive: true });
fs.writeFileSync(path.join(dr, 'ic_stat_kundalik.xml'), `<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="24dp" android:height="24dp" android:viewportWidth="24" android:viewportHeight="24">
    <path android:fillColor="#FFFFFFFF" android:pathData="M12,22c1.1,0 2,-0.9 2,-2h-4c0,1.1 0.9,2 2,2zM18,16v-5c0,-3.07 -1.64,-5.64 -4.5,-6.32V4c0,-0.83 -0.67,-1.5 -1.5,-1.5s-1.5,0.67 -1.5,1.5v0.68C7.63,5.36 6,7.92 6,11v5l-2,2v1h16v-1l-2,-2z"/>
</vector>
`);
