"""Cabinet Lab: writes one paste-ready prompt per cabinet into prompts/.

    python3 cabinet-lab/build.py

Each prompt is src/base.md with a brief from src/briefs/ and the whole of harness.html dropped in, so it stands on its own:
the model it's given to needs nothing else. A brief's first line is '# <the cabinet's title>'; the rest is the brief.
"""
import os, glob
D = os.path.dirname(os.path.abspath(__file__))
rd = lambda *p: open(os.path.join(D, *p), encoding='utf-8').read()
base, harness = rd('src', 'base.md'), rd('harness.html').rstrip('\n')
assert base.count('{{TITLE}}') == 1 and base.count('{{BRIEF}}') == 1 and base.count('{{HARNESS}}') == 1
os.makedirs(os.path.join(D, 'prompts'), exist_ok=True)
for old in glob.glob(os.path.join(D, 'prompts', '*.md')):
    os.remove(old)
for path in sorted(glob.glob(os.path.join(D, 'src', 'briefs', '*.md'))):
    head, _, brief = open(path, encoding='utf-8').read().partition('\n')
    assert head.startswith('# '), path
    out = base.replace('{{TITLE}}', head[2:].strip()).replace('{{BRIEF}}', brief.strip()).replace('{{HARNESS}}', harness)
    name = os.path.basename(path)
    open(os.path.join(D, 'prompts', name), 'w', encoding='utf-8').write(out)
    print('prompts/' + name, len(out.encode()), 'bytes')
