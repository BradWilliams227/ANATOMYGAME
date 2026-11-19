#!/usr/bin/env python3
"""Inline the editable sources. Optional maintenance command, not needed to play."""
from pathlib import Path
import argparse
import re

HERE = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--check', action='store_true', help='fail if the standalone is stale')
args = parser.parse_args()
source = (HERE / 'index.html').read_text(encoding='utf-8')
css_tag = '  <link rel="stylesheet" href="./styles.css">'
assert source.count(css_tag) == 1
css = (HERE / 'styles.css').read_text(encoding='utf-8')
assert '</style' not in css.lower()
source = source.replace(css_tag, f'  <style>\n{css}  </style>')
script_tags = re.findall(r'^  <script src="\./([a-z]+\.js)" defer></script>\n',source,re.M)
assert script_tags == ['questions.js','scenes.js','rules.js','game.js']
inline = []
for name in script_tags:
    script = (HERE / name).read_text(encoding='utf-8')
    if '</script' in script.lower():
        raise ValueError(f'{name} must not contain a literal closing script tag')
    source = source.replace(f'  <script src="./{name}" defer></script>\n','')
    inline.append(f'  <script data-source="{name}">\n{script}  </script>')
assert source.count('</body>') == 1
source = source.replace('</body>','\n'.join(inline) + '\n</body>')
assert '<script src=' not in source and '<link rel="stylesheet"' not in source
out = HERE / 'PLAY-ANAT-OOPS.html'
if args.check:
    if not out.exists() or out.read_text(encoding='utf-8') != source:
        raise SystemExit('Standalone is stale. Run python3 build-standalone.py.')
    print('Standalone is exactly regenerated from editable sources.')
else:
    out.write_text(source,encoding='utf-8')
    print(f'Wrote {out.name}')
