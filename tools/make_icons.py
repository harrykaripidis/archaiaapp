#!/usr/bin/env python3
"""Φτιάχνει το εικονίδιο της εφαρμογής (Ἀ σε τερακότα) για όλες τις πυκνότητες. Απαιτεί Pillow και τη γραμματοσειρά DejaVu Serif."""
from PIL import Image,ImageDraw,ImageFont
import os
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','android','res')
for d,px in [('mdpi',48),('hdpi',72),('xhdpi',96),('xxhdpi',144),('xxxhdpi',192)]:
    im=Image.new('RGB',(192,192),'#9c3521');dr=ImageDraw.Draw(im)
    f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf',130)
    dr.text((96,96),'Ἀ',font=f,fill='#fafbf9',anchor='mm')
    os.makedirs(os.path.join(root,'mipmap-'+d),exist_ok=True)
    im.resize((px,px),Image.LANCZOS).save(os.path.join(root,'mipmap-'+d,'ic_launcher.png'))
