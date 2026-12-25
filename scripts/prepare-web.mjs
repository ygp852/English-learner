#!/usr/bin/env node
/**
 * 打包静态前端文件到 www/ 供 Capacitor Android 构建，
 * 并同步 capacitor.config.json 的云端热更新地址（默认指向老杨腾讯云服务器）。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const WWW_DIR = path.join(ROOT, 'www');

const FILES_TO_COPY = ['index.html', 'manifest.webmanifest', 'sw.js', 'version.json'];
const DIRS_TO_COPY = ['css', 'js', 'icons', 'audio'];

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDirRecursive(srcPath, destPath);
    else if (entry.isFile()) fs.copyFileSync(srcPath, destPath);
  }
}

function main() {
  const versionInfo = JSON.parse(fs.readFileSync(path.join(ROOT, 'version.json'), 'utf8'));
  const liveUrl = (process.env.CAP_LIVE_URL || versionInfo.liveUrl || 'http://124.220.175.49/english/').trim();

  fs.rmSync(WWW_DIR, { recursive: true, force: true });
  fs.mkdirSync(WWW_DIR, { recursive: true });

  for (const relFile of FILES_TO_COPY) {
    const src = path.join(ROOT, relFile);
    if (fs.existsSync(src)) fs.copyFileSync(src, path.join(WWW_DIR, relFile));
  }
  for (const relDir of DIRS_TO_COPY) {
    const src = path.join(ROOT, relDir);
    if (fs.existsSync(src)) copyDirRecursive(src, path.join(WWW_DIR, relDir));
  }

  const capConfigPath = path.join(ROOT, 'capacitor.config.json');
  const capCfg = JSON.parse(fs.readFileSync(capConfigPath, 'utf8'));
  if (liveUrl) {
    const parsed = new URL(liveUrl);
    capCfg.server = {
      url: liveUrl,
      cleartext: parsed.protocol === 'http:',
      androidScheme: parsed.protocol === 'http:' ? 'http' : 'https',
      allowNavigation: [parsed.hostname]
    };
  }
  fs.writeFileSync(capConfigPath, `${JSON.stringify(capCfg, null, 2)}\n`);
  console.log(`[prepare-web] Built www/ cleanly (liveUrl=${liveUrl})`);
}

main();
