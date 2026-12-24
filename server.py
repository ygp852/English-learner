#!/usr/bin/env python3
"""
词境 LexiSpark 本地服务：
1. 静态托管前端页面（默认 http://127.0.0.1:8765）
2. 提供免 Key 的英译中词典自动探索接口：POST /api/lookup-batch
   （优先有道词典专业释义+音标，自动降级到有道提示与 Google 词典）
"""
import json
import os
import re
import sys
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8765

LOOKUP_CACHE = {}

POS_PATTERN = re.compile(
    r'^((?:n|v|vt|vi|adj|adv|prep|conj|pron|int|num|art|aux|abbr|pl)\.(?:/(?:n|v|vt|vi|adj|adv|prep|conj)\.)*)\s*(.+)$',
    re.IGNORECASE,
)


def parse_pos_line(text):
    text = (text or '').strip()
    m = POS_PATTERN.match(text)
    if m:
        return {'pos': m.group(1).strip(), 'def': m.group(2).strip()}
    return {'pos': '', 'def': text}


def fetch_json(url, timeout=6):
    req = urllib.request.Request(
        url,
        headers={
            'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36',
            'Accept': 'application/json, text/plain, */*',
        },
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read().decode('utf-8', errors='replace')
        return json.loads(raw)


def lookup_youdao_jsonapi(word):
    q = urllib.parse.quote(word)
    data = fetch_json(f'https://dict.youdao.com/jsonapi?q={q}', timeout=6)
    ec_words = data.get('ec', {}).get('word', [])
    if not ec_words:
        return None
    entry = ec_words[0]
    usphone = (entry.get('usphone') or '').strip()
    ukphone = (entry.get('ukphone') or '').strip()
    phone = usphone or ukphone
    phonetic = f'/{phone}/' if phone else ''

    meanings = []
    for item in entry.get('trs', []):
        try:
            parts = item.get('tr', [{}])[0].get('l', {}).get('i', [])
            if isinstance(parts, list):
                line = ''.join(str(p) for p in parts).strip()
            else:
                line = str(parts).strip()
            if line:
                meanings.append(parse_pos_line(line))
        except Exception:
            continue

    if not meanings:
        return None

    brief_parts = []
    for m in meanings[:4]:
        short_def = re.split(r'[；;]', m['def'])[0].strip()
        if m['pos']:
            brief_parts.append(f"{m['pos']} {short_def}")
        else:
            brief_parts.append(short_def)

    return {
        'word': word,
        'phonetic': phonetic,
        'briefMeaning': '；'.join(brief_parts),
        'meanings': meanings[:6],
        'source': 'youdao',
    }


def lookup_youdao_suggest(word):
    q = urllib.parse.quote(word)
    data = fetch_json(f'https://dict.youdao.com/suggest?num=3&doctype=json&q={q}', timeout=5)
    entries = data.get('data', {}).get('entries', [])
    if not entries:
        return None
    target = None
    for e in entries:
        if (e.get('entry') or '').strip().lower() == word.lower():
            target = e
            break
    if not target:
        target = entries[0]
    explain = (target.get('explain') or '').strip()
    if not explain:
        return None
    parts = [p.strip() for p in re.split(r'[；;]', explain) if p.strip()]
    meanings = [parse_pos_line(p) for p in parts[:6]]
    return {
        'word': word,
        'phonetic': '',
        'briefMeaning': explain,
        'meanings': meanings,
        'source': 'youdao_suggest',
    }


def lookup_google(word):
    q = urllib.parse.quote(word)
    url = f'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=zh-CN&dt=t&dt=bd&q={q}'
    data = fetch_json(url, timeout=6)
    primary = ''
    if isinstance(data, list) and data and isinstance(data[0], list):
        primary = ''.join(seg[0] for seg in data[0] if isinstance(seg, list) and seg and seg[0]).strip()

    pos_map = {
        'noun': 'n.',
        'verb': 'v.',
        'adjective': 'adj.',
        'adverb': 'adv.',
        'preposition': 'prep.',
        'conjunction': 'conj.',
        'pronoun': 'pron.',
    }
    meanings = []
    if isinstance(data, list) and len(data) > 1 and isinstance(data[1], list):
        for group in data[1]:
            if isinstance(group, list) and len(group) >= 2:
                pos_en = str(group[0]).lower()
                terms = [str(t) for t in group[1][:5] if t]
                if terms:
                    meanings.append({
                        'pos': pos_map.get(pos_en, pos_en),
                        'def': '，'.join(terms),
                    })

    if not meanings and primary:
        meanings = [{'pos': '', 'def': primary}]

    if not meanings:
        return None

    brief = primary or '；'.join(m['def'] for m in meanings[:3])
    return {
        'word': word,
        'phonetic': '',
        'briefMeaning': brief,
        'meanings': meanings[:5],
        'source': 'google',
    }


def lookup_single_word(raw_word):
    word = (raw_word or '').strip()
    if not word:
        return None
    cache_key = word.lower()
    if cache_key in LOOKUP_CACHE:
        return {**LOOKUP_CACHE[cache_key], 'word': word}

    result = None
    for fn in (lookup_youdao_jsonapi, lookup_youdao_suggest, lookup_google):
        try:
            result = fn(word)
            if result and result.get('briefMeaning'):
                break
        except Exception:
            continue

    if result:
        LOOKUP_CACHE[cache_key] = result
        return result

    return {
        'word': word,
        'phonetic': '',
        'briefMeaning': '',
        'meanings': [],
        'source': 'none',
    }


class LexiRequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT_DIR, **kwargs)

    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == '/api/health':
            self._send_json(200, {'ok': True, 'service': 'LexiSpark'})
            return
        if parsed.path == '/api/lookup':
            qs = urllib.parse.parse_qs(parsed.query)
            word = (qs.get('word') or [''])[0].strip()
            res = lookup_single_word(word)
            self._send_json(200, {'ok': True, 'result': res})
            return
        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == '/api/lookup-batch':
            try:
                length = int(self.headers.get('Content-Length', '0'))
                body = self.rfile.read(length).decode('utf-8')
                payload = json.loads(body) if body else {}
                words = payload.get('words', [])
                if not isinstance(words, list):
                    self._send_json(400, {'ok': False, 'error': 'words must be a list'})
                    return
                # 单批最多处理 50 个（前端会分批并显示实时进度）
                clean_words = [str(w).strip() for w in words[:50] if str(w).strip()]
                results_map = {}
                with ThreadPoolExecutor(max_workers=6) as pool:
                    fut_map = {pool.submit(lookup_single_word, w): w for w in clean_words}
                    for fut in as_completed(fut_map):
                        w = fut_map[fut]
                        try:
                            results_map[w.lower()] = fut.result()
                        except Exception:
                            results_map[w.lower()] = {
                                'word': w,
                                'phonetic': '',
                                'briefMeaning': '',
                                'meanings': [],
                                'source': 'error',
                            }
                ordered = [results_map.get(w.lower()) for w in clean_words]
                self._send_json(200, {'ok': True, 'results': ordered})
            except Exception as exc:
                self._send_json(500, {'ok': False, 'error': str(exc)})
            return
        self._send_json(404, {'ok': False, 'error': 'Not found'})

    def _send_json(self, status, data):
        encoded = json.dumps(data, ensure_ascii=False).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(encoded)))
        self.end_headers()
        self.wfile.write(encoded)

    def log_message(self, format, *args):
        # 保持日志简洁
        if args and '/api/' in str(args[0]):
            sys.stdout.write('[LexiSpark] %s\n' % (format % args))
            sys.stdout.flush()


if __name__ == '__main__':
    server = ThreadingHTTPServer(('127.0.0.1', PORT), LexiRequestHandler)
    print(f'LexiSpark server running at http://127.0.0.1:{PORT}/', flush=True)
    server.serve_forever()
