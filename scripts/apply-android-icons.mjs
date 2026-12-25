#!/usr/bin/env node
/**
 * 定制 Capacitor 生成的 Android 原生工程：
 *  1) 写入「老杨背单词」方案 C 卡通老杨全套启动图标（含自适应图标安全区）
 *  2) 配置温润纸白启动背景色与深青靛图标背景色（无丑陋白屏/默认绿机器人）
 *  3) 写入版本号、允许连接腾讯云 HTTP 明文地址、预留麦克风权限（为未来口语跟读做准备）
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const ANDROID_RES = path.join(ROOT, 'android', 'app', 'src', 'main', 'res');
const APP_GRADLE = path.join(ROOT, 'android', 'app', 'build.gradle');
const MANIFEST_PATH = path.join(ROOT, 'android', 'app', 'src', 'main', 'AndroidManifest.xml');

const ICON_192 = path.join(ROOT, 'icons', 'icon-192.png');
const ICON_512 = path.join(ROOT, 'icons', 'icon-512.png');
const ICON_MASKABLE = path.join(ROOT, 'icons', 'icon-maskable-512.png');

const MIPMAP_TARGETS = [
  { dir: 'mipmap-mdpi', launcher: ICON_192 },
  { dir: 'mipmap-hdpi', launcher: ICON_192 },
  { dir: 'mipmap-xhdpi', launcher: ICON_192 },
  { dir: 'mipmap-xxhdpi', launcher: ICON_512 },
  { dir: 'mipmap-xxxhdpi', launcher: ICON_512 }
];

function applyIconsAndTheme() {
  for (const { dir, launcher } of MIPMAP_TARGETS) {
    const outDir = path.join(ANDROID_RES, dir);
    fs.mkdirSync(outDir, { recursive: true });
    fs.copyFileSync(launcher, path.join(outDir, 'ic_launcher.png'));
    fs.copyFileSync(launcher, path.join(outDir, 'ic_launcher_round.png'));
    fs.copyFileSync(ICON_MASKABLE, path.join(outDir, 'ic_launcher_foreground.png'));
  }

  const valuesDir = path.join(ANDROID_RES, 'values');
  fs.mkdirSync(valuesDir, { recursive: true });

  fs.writeFileSync(
    path.join(valuesDir, 'ic_launcher_background.xml'),
    `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#1C475C</color>\n</resources>\n`
  );

  fs.writeFileSync(
    path.join(valuesDir, 'colors.xml'),
    `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="colorPrimary">#3B5BDB</color>\n    <color name="colorPrimaryDark">#FAF8F4</color>\n    <color name="colorAccent">#3B5BDB</color>\n    <color name="launchBg">#FAF8F4</color>\n</resources>\n`
  );

  const stylesPath = path.join(valuesDir, 'styles.xml');
  if (fs.existsSync(stylesPath)) {
    let styles = fs.readFileSync(stylesPath, 'utf8');
    styles = styles.replace(
      /<item name="android:background">@drawable\/splash<\/item>/,
      '<item name="android:background">@color/launchBg</item>\n        <item name="android:statusBarColor">@color/launchBg</item>\n        <item name="android:windowLightStatusBar">true</item>'
    );
    if (!styles.includes('android:windowLightStatusBar') && styles.includes('AppTheme.NoActionBar"')) {
      styles = styles.replace(
        /<style name="AppTheme\.NoActionBar"[^>]*>/,
        (m) =>
          `${m}\n        <item name="android:windowBackground">@color/launchBg</item>\n        <item name="android:statusBarColor">@color/launchBg</item>\n        <item name="android:windowLightStatusBar">true</item>`
      );
    }
    fs.writeFileSync(stylesPath, styles);
  }
  console.log('[apply-android-icons] Applied Option C cartoon Laoyang icons & warm paper theme.');
}

function patchManifest() {
  if (!fs.existsSync(MANIFEST_PATH)) return;
  let manifest = fs.readFileSync(MANIFEST_PATH, 'utf8');

  const permissions = [
    'android.permission.INTERNET',
    'android.permission.ACCESS_NETWORK_STATE',
    'android.permission.RECORD_AUDIO',
    'android.permission.MODIFY_AUDIO_SETTINGS'
  ];
  for (const perm of permissions) {
    if (!manifest.includes(perm)) {
      manifest = manifest.replace(
        '<application',
        `    <uses-permission android:name="${perm}" />\n    <application`
      );
    }
  }

  if (!manifest.includes('android:usesCleartextTraffic')) {
    manifest = manifest.replace(
      '<application',
      '<application\n        android:usesCleartextTraffic="true"'
    );
  }

  fs.writeFileSync(MANIFEST_PATH, manifest);
  console.log('[apply-android-icons] Patched AndroidManifest.xml (cleartext HTTP + audio permissions).');
}

function patchGradle() {
  if (!fs.existsSync(APP_GRADLE)) return;
  const versionInfo = JSON.parse(fs.readFileSync(path.join(ROOT, 'version.json'), 'utf8'));
  const versionName = (process.env.ANDROID_VERSION_NAME || versionInfo.version || '1.3.1').trim();
  const parsedCode = Number.parseInt(process.env.ANDROID_VERSION_CODE || '1', 10);
  const versionCode = Number.isFinite(parsedCode) && parsedCode > 0 ? parsedCode : 1;

  let gradle = fs.readFileSync(APP_GRADLE, 'utf8');
  gradle = gradle.replace(/versionCode\s+\d+/, `versionCode ${versionCode}`);
  gradle = gradle.replace(/versionName\s+"[^"]*"/, `versionName "${versionName}"`);
  fs.writeFileSync(APP_GRADLE, gradle);
  console.log(`[apply-android-icons] Patched build.gradle (versionCode=${versionCode}, versionName=${versionName}).`);
}

applyIconsAndTheme();
patchManifest();
patchGradle();
