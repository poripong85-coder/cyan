#!/usr/bin/env python3
"""손글씨 글꼴(하이멜로디)에서 사이트에 쓰인 글자만 골라 작은 글꼴 파일을 만들어요.

    pip install fonttools brotli
    python3 tools/pen-font.py

- 원본: Google Fonts 의 HiMelody-Regular.ttf (SIL OFL 1.1, assets/fonts/OFL.txt)
- 결과: assets/fonts/cyan-pen.woff2  (style.css 의 'Cyan Pen')
- 새 글자를 쓰셨다면 다시 돌려 주세요. 안 돌려도 빠진 글자만 구글의 하이멜로디로 보여요.
"""
import glob, os, re, subprocess, sys, tempfile, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_URL = 'https://raw.githubusercontent.com/google/fonts/main/ofl/himelody/HiMelody-Regular.ttf'
OUT = os.path.join(ROOT, 'assets', 'fonts', 'cyan-pen.woff2')

files = glob.glob(os.path.join(ROOT, '*.html')) + glob.glob(os.path.join(ROOT, 'assets', 'js', '*.js')) \
      + glob.glob(os.path.join(ROOT, 'assets', 'css', '*.css'))
chars = set(chr(i) for i in range(0x20, 0x7f))          # 영문 · 숫자 · 기호는 늘
for f in files:
    text = re.sub(r'\sd="[^"]*"', ' ', open(f, encoding='utf-8').read())   # 그림 경로 숫자는 빼고
    chars |= {c for c in text if ord(c) > 0x7e}

with tempfile.TemporaryDirectory() as tmp:
    src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(tmp, 'HiMelody-Regular.ttf')
    if not os.path.exists(src):
        urllib.request.urlretrieve(SRC_URL, src)
    txt = os.path.join(tmp, 'chars.txt')
    open(txt, 'w', encoding='utf-8').write(''.join(sorted(chars)))
    subprocess.run(['pyftsubset', src, '--text-file=' + txt, '--flavor=woff2', '--output-file=' + OUT,
                    '--layout-features=*', '--no-hinting', '--desubroutinize'], check=True)
print(f'{len(chars)}자 → {os.path.relpath(OUT, ROOT)} ({os.path.getsize(OUT) // 1024} KB)')
