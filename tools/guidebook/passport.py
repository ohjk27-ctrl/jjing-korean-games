import os;SITE=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'));WORK=os.getcwd()
# 인쇄용 한국어 여권·수료증(보드게임 18가지). 게임 순서와 이름은 사이트의 SECT를 따라요.
import json,html
from playwright.sync_api import sync_playwright
B=json.load(open('bd.json'));N={b[0]:b[1] for b in B['BG']};N.update({g['id']:g['name'] for g in B['G']})
ids=[i for s in B['SECT']['b'] for i in s[2]];ids=[i for i in ids if i!='mori']+['mori'];K=[i.replace('box-','') for i in ids]
COL=dict(school='#2c6b52',safe='#15936f',body='#1c8f8f',family='#b8436a',home='#d9733a',village='#f0b400',time='#5a48b5',food='#c03a4b',mart='#e2463c',traffic='#2b7cc4',nature='#2f8148',jobs='#3b5a9c',fest='#c2185b',public='#6d4c41',world='#7b3fb0',study='#2c4a8c',byeori='#d2607a',mori='#2d9a86')
ic=lambda k:f'file://{SITE}/img/bg/{k}.svg' if (k in N and k not in('byeori','mori')) else f'file://{SITE}/img/{k}-icon.svg'
E=html.escape
cell=lambda k:f'<div class="c" style="--k:{COL[k]}"><i></i><img src="{ic(k)}"><b>{E(N[k])}</b><div class="st">도장</div><div class="l"><p>날짜</p><p>내가 말한 문장</p><p></p></div></div>'
def cert(small,n,ks):return f'<section class="p"><div class="ce"><p class="s">{small}</p><h1>수료증</h1><p class="nm"><u></u> 은/는</p><p>한국어 보드게임 {n}가지를 모두 놀며<br>한국어로 묻고, 대답하고, 함께 웃었어요.<br>그 용기와 노력을 칭찬하며 이 증서를 드려요.</p><div class="ics">{"".join(f"<img src={chr(34)}{ic(k)}{chr(34)}>" for k in ks)}</div><div class="sg"><div>날짜</div><div>선생님</div></div></div></section>'
S=[k for k in K if k not in('byeori','mori')]
H=f'''<!doctype html><html lang="ko"><meta charset="utf-8"><title>한국어 여권·수료증</title><style>@font-face{{font-family:J;src:url(file://{SITE}/fonts/Jua-Regular.woff2)}}@font-face{{font-family:N;src:url(file://{SITE}/fonts/NotoSansKR-VF.woff2);font-weight:100 900}}
@page{{size:A4;margin:0}}*{{box-sizing:border-box;margin:0}}html{{-webkit-print-color-adjust:exact}}body{{font:400 9pt/1.4 N;color:#23202f;word-break:keep-all}}.p{{width:210mm;height:297mm;padding:11mm 12mm;break-after:page;overflow:hidden}}.p:last-child{{break-after:auto}}
header{{display:flex;align-items:flex-end;gap:6mm;border-bottom:.7mm solid #23202f;padding-bottom:2.5mm;margin-bottom:3.5mm}}header h1{{font:400 24pt/1.1 J;flex:1}}header small{{display:block;font:700 8pt N;letter-spacing:.14em;color:#5b566b}}header p{{border-bottom:.3mm solid #23202f;width:42mm;padding-bottom:1mm;font-size:10pt}}
.g{{display:grid;grid-template-columns:1fr 1fr;gap:2.6mm 4mm}}.c{{position:relative;height:25.4mm;border:.3mm solid #cfcbd9;border-radius:3mm;padding:2mm 3mm 2mm 8mm;overflow:hidden;display:grid;grid-template-columns:18mm 1fr;grid-template-rows:7mm 1fr;column-gap:3mm}}.c i{{position:absolute;inset:0 auto 0 0;width:5mm;background:var(--k)}}.c img{{width:7mm;height:7mm;position:absolute;left:8mm;top:1.8mm;border-radius:1.4mm}}.c b{{grid-column:1/3;padding-left:9mm;font:400 11pt/7mm J}}
.st{{width:14.6mm;height:14.6mm;border:.35mm dashed #8d879e;border-radius:50%;display:grid;place-items:center;color:#6d677e;font-size:8pt;margin-left:1.5mm}}.l p{{height:5mm;border-bottom:.25mm solid #a9a4b8;font-size:7.8pt;color:#5b566b;line-height:4.8mm}}
footer{{margin-top:3mm;font-size:9pt;line-height:1.55;color:#3f3a50;display:flex;justify-content:space-between;gap:8mm}}
.ce{{height:100%;border:1.2mm double #1d1a2c;outline:.8mm solid #1d1a2c;outline-offset:-3mm;border-radius:5mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-size:15pt;line-height:1.9}}.ce h1{{font:400 46pt/1.3 J;margin:3mm 0 9mm}}.ce .s{{font:400 16pt J;color:#c62f33}}.ce u{{display:inline-block;width:62mm;border-bottom:.4mm solid #23202f;text-decoration:none;height:8mm}}
.ics{{width:132mm;display:flex;flex-wrap:wrap;justify-content:center;gap:4mm;margin:10mm 0 16mm}}.ics img{{width:10.6mm;height:10.6mm;border-radius:2mm}}.sg{{display:flex;gap:20mm}}.sg div{{width:54mm;border-top:.4mm solid #23202f;padding-top:1.5mm;font-size:12pt}}</style>
<section class="p"><header><h1><small>KOREAN PASSPORT</small>한국어 여권</h1><p>이름</p><p>학년·반</p></header><div class="g">{"".join(map(cell,K))}</div><footer><span>게임 하나를 끝낼 때마다 도장을 받고, 그날 가장 잘 말한 문장을 적어요.<br>「한 바퀴」 세트 16가지를 모으면 세트 수료증, 18가지를 모두 모으면 전체 수료증을 받아요!</span><span>찡쌤의 한국어 게임</span></footer></section>
{cert('찡쌤의 한국어 게임',18,K)}{cert('한국어 보드게임 세트',16,S)}</html>'''
assert len(K)==18
open('passport.html','w').write(H)
with sync_playwright() as p:
    b=p.chromium.launch();q=b.new_page(viewport={'width':794,'height':1123});q.goto('file://'+WORK+'/passport.html');q.wait_for_timeout(1200)
    print(q.evaluate("[...document.images].filter(i=>!i.naturalWidth).length+' 빠진 그림, 아래 여백 '+Math.round(document.querySelector('.p').getBoundingClientRect().bottom-document.querySelector('footer').getBoundingClientRect().bottom)"));q.pdf(path='passport.pdf',prefer_css_page_size=True,print_background=True,tagged=True);b.close()
