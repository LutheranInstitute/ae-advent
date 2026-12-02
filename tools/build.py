#!/usr/bin/env python3
"""Build index.html: inline solutions/_lib.js + day01..12.js into src/template.html. No external assets."""
import os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
parts=[open(os.path.join(R,'solutions','_lib.js'),encoding='utf-8').read()]
for n in range(1,13): parts.append(open(os.path.join(R,'solutions',f'day{n:02d}.js'),encoding='utf-8').read())
js='\n'.join(parts)
assert '</script' not in js
t=open(os.path.join(R,'src','template.html'),encoding='utf-8').read()
out=t.replace('/*__AE__*/',js)
open(os.path.join(R,'index.html'),'w',encoding='utf-8').write(out)
print('index.html',len(out.encode()),'bytes')
