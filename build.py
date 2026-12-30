#!/usr/bin/env python3
"""Συναρμολογεί το dist/archaia.html (ένα αυτόνομο αρχείο) και το index.html από το src/."""
import os
import re

root = os.path.dirname(os.path.abspath(__file__))


def rd(*p):
    with open(os.path.join(root, *p), encoding='utf8', newline='') as f:
        return f.read().replace('\r\n', '\n')


def data_files():
    """data.js, data2.js, ... data10.js με φυσική σειρά."""
    files = [f for f in os.listdir(os.path.join(root, 'src')) if re.fullmatch(r'data\d*\.js', f)]
    def num(f):
        m = re.search(r'\d+', f)
        return int(m.group()) if m else 1
    return sorted(files, key=num)


data = ''.join(rd('src', f) + '\n' for f in data_files())
html = rd('src', 'template.html').replace('/*CSS*/', rd('src', 'style.css')).replace('/*JS*/', data + rd('src', 'app.js'))
os.makedirs(os.path.join(root, 'dist'), exist_ok=True)
for out in (os.path.join(root, 'dist', 'archaia.html'), os.path.join(root, 'index.html')):
    with open(out, 'w', encoding='utf8', newline='\n') as f:
        f.write(html)
print('dist/archaia.html + index.html', len(html), 'chars,', len(data_files()), 'data files')
