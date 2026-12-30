#!/usr/bin/env python3
"""Φτιάχνει το android/build/assets/index.html από το dist/archaia.html, με ενσωματωμένα (offline) τα fonts."""
import os

here = os.path.dirname(os.path.abspath(__file__))
root = os.path.dirname(here)
with open(os.path.join(root, 'dist', 'archaia.html'), encoding='utf8') as f:
    h = f.read()
with open(os.path.join(here, 'fonts.css'), encoding='utf8') as f:
    fonts = f.read().replace('\r\n', '\n')
st = h.index('<style>') + len('<style>')
out = ('<!doctype html>\n<html lang="el">\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n'
       '<title>Αρχαία από την αρχή</title>\n<style>\n' + fonts + 'body{margin:0}[hidden]{display:none!important}\n' + h[st:])
os.makedirs(os.path.join(here, 'build', 'assets'), exist_ok=True)
with open(os.path.join(here, 'build', 'assets', 'index.html'), 'w', encoding='utf8', newline='\n') as f:
    f.write(out)
print('android assets ok', len(out), 'chars')
