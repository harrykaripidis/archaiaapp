#!/usr/bin/env python3
"""Συναρμολογεί το dist/archaia.html (ένα αυτόνομο αρχείο) από το src/."""
import os
root=os.path.dirname(os.path.abspath(__file__))
rd=lambda *p:open(os.path.join(root,*p),encoding='utf8').read()
data=''.join(rd('src',f)+'\n' for f in ['data.js','data2.js','data3.js','data4.js','data5.js','data6.js','data7.js','data8.js','data9.js'])
html=rd('src','template.html').replace('/*CSS*/',rd('src','style.css')).replace('/*JS*/',data+rd('src','app.js'))
os.makedirs(os.path.join(root,'dist'),exist_ok=True)
open(os.path.join(root,'dist','archaia.html'),'w',encoding='utf8').write(html)
open(os.path.join(root,'index.html'),'w',encoding='utf8').write(html)
print('dist/archaia.html + index.html',len(html),'bytes')
