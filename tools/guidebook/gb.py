import os;SITE=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'));WORK=os.getcwd()
import json,re,html
from playwright.sync_api import sync_playwright
D=json.load(open('gd.json'));G={g['id']:g for g in D['g']};ORD=[g['id'] for g in D['g']];SECT=D['sect']
SO={i:s[0] for s in SECT for i in s[2]}
def cl(s):
    s=s.replace('위쪽 메뉴 「더 보기」의 「찡쌤의 한국어교실」','위쪽 메뉴의 「한국어교실」').replace('콤보','점수를 더 받고').replace('모르면 🔊로','모르면 듣기 단추로').replace('🔊 듣기 단추','듣기 단추').replace('엄마가 준 쪽지','가족이 준 쪽지').replace('(베트남어·러시아어는 ⚙ 설정에서)','')
    s=re.sub(r'[⚡🐢⚙🔊📒🎤👤]\ufe0f?\s?','',s).replace('**','')
    return html.escape(s,quote=False)
def short(s):return re.sub(r'\s*·\s*A4 (\d+)쪽$',r' (A4 \1쪽)',s)
CSS='''@font-face{font-family:J;src:url(file://__SITE__/fonts/Jua-Regular.woff2)}@font-face{font-family:N;src:url(file://__SITE__/fonts/NotoSansKR-VF.woff2);font-weight:100 900}
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact}body{font:400 10.6pt/1.62 N,"Noto Sans CJK SC";color:#23202f;word-break:keep-all;overflow-wrap:break-word}
.p{width:210mm;height:297mm;padding:16mm 17mm 17mm;position:relative;break-after:page;overflow:hidden;display:flex;flex-direction:column;gap:5mm}.p:last-child{break-after:auto}
.ft{position:absolute;left:17mm;right:17mm;bottom:8mm;display:flex;justify-content:space-between;font-size:8.4pt;color:#625d72}
h1{font:400 25pt/1.25 J;color:#23202f}h2{font:400 15pt/1.3 J;margin-bottom:1.6mm}h3{font-size:10.8pt;font-weight:800;margin-bottom:.6mm}
.lead{font-size:11.2pt;color:#4a455a}ol,ul{padding-left:5.6mm}li{margin:.7mm 0}li::marker{font-weight:800;color:#3b2d8f}
table{width:100%;border-collapse:collapse;font-size:9.6pt;line-height:1.48}th{text-align:left;background:#23202f;color:#fff;font-weight:700;padding:1.7mm 2.6mm}td{padding:1.55mm 2.6mm;border-bottom:.25mm solid #d9d5e2;vertical-align:top}td:first-child{font-weight:700}
.two{display:grid;grid-template-columns:1fr 1fr;gap:5mm}.box{border-radius:4mm;background:#f5f3fa;padding:4.4mm 5mm}.gd{background:var(--c)}
.shot{width:100%;display:block;border-radius:3mm;border:.4mm solid #23202f}.cap{font-size:8.6pt;color:#4a455a;margin-top:1mm}
.hd{margin:-16mm -17mm 0;padding:11mm 17mm 6mm;background:var(--c)}.hd small{display:block;font-size:9.4pt;font-weight:700;color:#3f3a50}.hd h1{font-size:23pt}
.hd p{margin-top:1.4mm;font-size:10.4pt;color:#2e2a3c}
dl{display:grid;grid-template-columns:24mm 1fr;font-size:9.5pt;line-height:1.5}dt,dd{padding:1.05mm 0;border-bottom:.25mm solid #e0dce8}dt{font-weight:800}
.tight .two:not(.sm){padding:0 13mm}.tight dl{font-size:9.3pt;line-height:1.45}.tight dt,.tight dd{padding:.7mm 0}.tight .sm{font-size:9.3pt;line-height:1.46}.tight h2{font-size:13pt;margin-bottom:.8mm}.tight .box{padding:3.2mm 5mm}.sm{font-size:9.5pt;line-height:1.52}.sm li{margin:.45mm 0}
.cv{background:#2b2070;color:#fff;justify-content:space-between}.cv h1{color:#fff;font-size:44pt;line-height:1.18}.cv .k{font:400 15pt J;color:#ffd84d}.cv .lead{color:#e8e4fb;font-size:13pt}
.th{display:grid;grid-template-columns:repeat(5,1fr);gap:4mm}.th div{font:400 8.8pt/1.3 J;color:#fff}.th img{width:100%;height:20.4mm;object-fit:cover;object-position:top;border-radius:2.4mm;display:block;margin-bottom:1.2mm}
.st{font-size:11.6pt;line-height:1.6}.st table{font-size:11pt}.st td,.st th{padding:2mm 3mm}
.sg{border-radius:5mm;overflow:hidden;border:.4mm solid #23202f;flex:1;display:flex;flex-direction:column}.sg header{background:var(--c);padding:3.4mm 5.5mm}.sg header h2{font-size:17pt;margin:0}.sg header p{font-size:11pt;line-height:1.5}
.sg .b{display:grid;grid-template-columns:82mm 1fr;gap:5.5mm;padding:4mm 5.5mm;font-size:11.8pt;line-height:1.55;flex:1;align-content:center}.sg .shot+.shot{margin-top:3mm}.sg li{margin:.9mm 0}.sg .n{margin-top:2mm;border-top:.25mm solid #d9d5e2;padding-top:2mm}
.sg b{font-weight:800}'''
CAP={'kongi':('단계 고르기','연습 판: ㄴ 위에 ㅏ를 놓으면 「나」'),'duri':('주제 고르기','흙 블록이 열리는 동안 낱말 고르기'),'fishing':('낚시터 고르기','들은 글자가 적힌 물고기 찾기'),'gyuli':('이름·도움말·부탁하는 사람 고르기','동네 지도에서 가게 찾기'),'miri':('이야기 고르기','단톡방에서 알맞은 답장 고르기'),'kkuri':('준비 단계와 요일 고르기','방에서 필요한 물건을 찾아 가방에 넣기'),'songi':('처음 들어가면 나오는 인사','오른쪽 방향 단추로 블록 밀기'),'defense':('학년·과목·단계 고르기','소리를 듣고 같은 낱말 고르기'),'mongi':('수준과 알 고르기','알에게 먹일 말 여섯 개 고르기'),'kori':('방 12곳에서 고르기','말을 듣고 물건을 제자리에 놓기'),'dali':('이름을 쓰고 시작하기','사계절 섬 지도'),'ttori':('사건 고르기','사건 파일과 탐정 임무 읽기'),'nuri':('이름을 쓰고 시작하기','교실에서 단서와 자물쇠 찾기')}
def cover(k,t,l):
    th=''.join(f'<div><img src="j/{i}{2 if i=="songi" else 1}.jpg">{html.escape(G[i]["name"])}</div>' for i in ORD)
    return f'<section class="p cv"><div><p class="k">찡쌤의 한국어 게임</p><h1>{t}</h1><p class="lead" style="margin-top:5mm">{l}</p></div><div class="th">{th}</div><p style="font-size:10.5pt">2026년 12월 30일 · 서울영림초등학교 오증교 · ohjk27-ctrl.github.io/jjing-korean-games</p></section>'
def wrap(ps,name,cls=''):
    n=len(ps);o=''
    for i,p in enumerate(ps):
        if i:p=p.replace('</section>',f'<div class="ft"><span>{name}</span><span>{i+1} / {n}</span></div></section>')
        o+=p
    return f'<!doctype html><html lang="ko"><meta charset="utf-8"><title>{name}</title><base href="file://__WORK__/"><style>{CSS}</style><body class="{cls}">{o}</body></html>'
def tb(h,rows):return '<table><tr>'+''.join(f'<th>{x}</th>' for x in h)+'</tr>'+''.join('<tr>'+''.join(f'<td>{x}</td>' for x in r)+'</tr>' for r in rows)+'</table>'
def P(s,c='',st=''):return f'<section class="p {c}" style="{st}">{s}</section>'
def ol(x):return '<ol>'+''.join(f'<li>{cl(i)}</li>' for i in x)+'</ol>'
def ul(x):return '<ul>'+''.join(f'<li>{cl(i)}</li>' for i in x)+'</ul>'
N=lambda i:html.escape(G[i]['name'])
# ---------- 교사용
T=[cover('t','태블릿 게임<br>가이드북<br>교사용','태블릿 게임 13가지의 단계, 놀이 순서, 기록, 지도 팁')]
T.append(P(f'''<h1>들어가며</h1><p class="lead">「찡쌤의 한국어 게임」에는 보드게임 18가지와 태블릿 게임 13가지가 있습니다. 이 가이드북은 태블릿 게임 13가지를 다룹니다. 모두 무료이고, 설치나 가입 없이 인터넷 창에서 바로 열립니다.</p>
<div><img class="shot" src="j/home.jpg" style="height:88mm;object-fit:cover;object-position:top"><p class="cap">처음 화면. 게임은 위쪽 「태블릿 게임」에서 고르고, 학생은 오른쪽 위 「학생 고르기」에서 고릅니다.</p></div>
<div><h2>어디에서, 무엇으로 하나요</h2><ul><li><b>게임 여는 곳:</b> 위쪽 메뉴 「태블릿 게임」에서 게임 이름을 누르면 소개, 단계, 놀이 순서를 보고 바로 시작할 수 있습니다.</li><li><b>기기:</b> 태블릿, 노트북, 전자칠판에서 됩니다. 크롬이나 엣지를 권합니다. 태블릿은 가로로 두면 화면을 넓게 씁니다.</li><li><b>소리:</b> 듣기가 들어가는 게임이 많으니 이어폰을 준비해 주세요.</li><li><b>도움말 언어:</b> 13가지 모두 중국어·영어·베트남어·러시아어를 고를 수 있습니다. 누리·디펜스·콩이는 몽골어, 디펜스·콩이는 우즈베크어·일본어·필리핀어 도움말도 있습니다. 게임마다 도움말이 나오는 범위는 조금씩 다릅니다.</li></ul></div>'''))
T.append(P('''<h1>모든 게임에 있는 기능</h1><div class="two">
<div class="box"><h3>학생 고르기</h3>오른쪽 위에서 이름을 고르고 게임을 하면 기록이 그 학생 이름으로 쌓입니다.</div>
<div class="box"><h3>학생 기록</h3>위쪽 메뉴에서 엽니다. 게임별 기록을 한눈에 보고 엑셀 파일로 저장합니다.</div>
<div class="box"><h3>한국어 여권</h3>목표를 넘으면 태블릿 게임 도장이 저절로 찍힙니다. 기준은 다음 쪽 표에 있습니다.</div>
<div class="box"><h3>활동지와 정답지</h3>13가지 모두 있습니다. 「인쇄 자료」나 게임 소개 화면에서 내려받습니다.</div></div>
<div class="box" style="background:#fff1c9"><h3>기록은 그 기기에만 남습니다</h3>기록은 그 기기의 브라우저에 저장됩니다. 학생마다 같은 기기를 쓰게 하고, 기기를 바꿀 때는 기록을 백업하거나 결과 코드로 옮겨 주세요.</div>
<div><h2>따라 말하기</h2><ul><li>게임 화면 위쪽 단추입니다. 방금 들은 말을 다시 듣고, 천천히 듣고, 내 목소리를 녹음해 견주어 봅니다.</li><li>듣기 문제의 답이 새지 않도록 글자는 녹음한 뒤에 보입니다.</li><li>처음 쓸 때 마이크를 허용해야 합니다. 녹음은 저장하거나 보내지 않으며, 창을 닫으면 지워집니다.</li></ul></div>
<div><h2>내 낱말장</h2><ul><li>위쪽 메뉴에서 엽니다. 「다시 볼 말」에는 틀린 말이, 「모은 말 모두」에는 지금까지 만난 말이 있습니다.</li><li>카드로 듣고 말하며 연습하고, 이제 아는 말은 「알아요」를 누릅니다.</li><li>「학생 기록」의 「이 학생 낱말장 보기」를 누르면 그 학생의 낱말장이 열립니다.</li></ul></div>'''+
tb(['게임','내 낱말장에 모이는 말'],[['토리·두리·코리·디펜스·몽이·꾸리','틀린 말과 모은 말'],['귤이·미리','틀린 말(미리는 더 좋은 답장 문장)'],['콩이·송이·달이·누리','모은 말'],['똘이','낱말을 따로 저장하지 않아 나오지 않음']])))
ST={'kongi':'초급·중급·고급 완료(3·6·9단계 별 받기), 낱말 도감 50','duri':'맞힌 낱말 30·100·200개','fishing':'연못·강·바다 완료(3·6·9단계 별 받기), 물고기 도감 50','gyuli':'초급·중급·고급 가게 11곳','miri':'초급·중급·고급 이야기 끝(각 5편)','kkuri':'열쇠고리 5·10·20·30개','songi':'초급·중급·고급 숲 통과(각 4판), 도전 숲 통과(2판)','defense':'낱말 친구 20·50·100','mongi':'동물 도감 3·8·16·24가지','kori':'초급·중급·고급 방 각 4곳 정리, 왕관 6개','dali':'섬 1·2·3·4곳 여권 스탬프','ttori':'사건 4개, 8개, 졸업 사건','nuri':'장소 4곳, 8곳, 학교 탈출'}
OV={'kongi':('자음·모음 모아쓰기, 받침, 겹받침','한글을 처음 배우는 학생','9단계, 낱말 156개'),'duri':('그림으로 생활 낱말 익히기','글자를 아직 다 못 읽는 학생부터','3단계 18주제, 낱말 446개'),'fishing':('글자 소리, 받침, 비슷한 소리 듣기','한글을 막 읽기 시작한 학생부터','9단계, 글자·낱말 150여 개'),'gyuli':('동네 가게, 물건 사기, 쪽지 읽기','글자를 막 읽기 시작한 학생부터','가게 11곳 × 3단계'),'miri':('상황에 맞는 답장, 존댓말, 단톡방 예절','친구와 말을 막 트기 시작한 학생','이야기 15편'),'kkuri':('알림장·시간표·날씨 읽기, 부탁하는 말','짧은 문장을 읽는 학생','3단계, 단계마다 열흘'),'songi':('조사, 「안」, 이어진 문장','한글을 읽을 수 있는 학생','14판'),'defense':('국어·수학·사회·과학 낱말, 학습 도구어','원적 학급 수업을 앞둔 학생','1~6학년, 탑 3단계와 보스'),'mongi':('움직임·상태·흉내 내는 말, 짧은 문장','낱말을 문장으로 넓히는 학생','알 8종, 낱말 96개'),'kori':('듣고 움직이기, 자리 말, 이어 말하기','짧은 문장을 듣기 시작한 학생부터','방 12곳, 문장 125개'),'dali':('명절과 세시풍속, 문화 비교','한국 문화를 처음 만나는 학생','사계절 섬 4곳'),'ttori':('증언 듣기·읽기, 단서 찾기, 보고서','듣기·읽기를 키우려는 중급 학생','사건 12개와 졸업 사건'),'nuri':('조사·허락·숫자·높임말 등 학교생활 말','초등 3~6학년','장소 12곳, 자물쇠 60개')}
PG={i:6+k for k,i in enumerate(ORD)}
T.append(P('<h1>한국어 여권 도장 기준</h1><p class="lead">게임마다 도장이 네 개 안팎 있습니다. 기준을 미리 알려 주면 학생이 스스로 목표를 정합니다.</p>'+tb(['게임','도장이 찍히는 때'],[[N(i),ST[i]] for i in ORD])+'''<div class="box"><h3>도장은 언제 찍히나요</h3>학생을 고르고 게임을 하면 기록을 보고 저절로 찍힙니다. 이름 없이 한 기록은 여권에 들어가지 않으니 「학생 고르기」부터 하게 해 주세요. 보드게임 도장은 선생님이 여권 화면에서 눌러 줍니다.</div>'''))
T.append(P('<h1>게임 한눈에 보기</h1>'+tb(['게임','배우는 것','이런 학생에게','분량','쪽'],[[N(i),*OV[i],PG[i]] for i in ORD])+'''<div><h2>어떤 순서로 하면 좋을까요</h2><ol><li><b>한글을 처음 배울 때:</b> 콩이로 글자를 만들고, 토리로 소리를 듣습니다.</li><li><b>글자를 읽기 시작하면:</b> 두리·귤이로 생활 낱말을, 코리로 듣고 움직이는 말을 넓힙니다.</li><li><b>짧은 문장을 읽으면:</b> 몽이와 송이로 문장을 만들고, 꾸리로 알림장을 읽습니다.</li><li><b>친구와 말을 트면:</b> 미리로 대화를, 누리로 학교생활 말을 익힙니다.</li><li><b>원적 학급 수업을 준비할 때:</b> 디펜스로 교과 낱말을, 똘이로 듣기와 읽기를 키웁니다.</li></ol><p>달이는 명절이 다가오는 주에 끼워 씁니다.</p></div>'''))
for i in ORD:
    g=G[i];c=CAP[i];a,b=(f'{i}1',f'{i}2')
    f=''.join(f'<dt>{cl(k)}</dt><dd>{cl(v)}</dd>' for k,v in g['facts'])
    l=''.join(f'<li><b>{cl(re.sub(r"^\d ","",k))}:</b> {cl(v)}</li>' for k,v in g['learn'])
    T.append(P(f'''<div class="hd"><small>{SO[i]} · {D["tgt"][i]}</small><h1>{N(i)}</h1><p>{cl(g["desc"])}</p></div>
<div class="two"><div><img class="shot" src="j/{a}.jpg"><p class="cap">{c[0]}</p></div><div><img class="shot" src="j/{b}.jpg"><p class="cap">{c[1]}</p></div></div>
<dl>{f}</dl><div class="two sm"><div><h2>놀이 순서</h2>{ol(g["steps"])}</div><div><h2>배우는 것</h2><ul>{l}</ul></div></div>
<div class="box gd sm"><h2>지도 팁</h2>{ul(g["tips"])}<p style="margin-top:1.4mm"><b>인쇄 자료:</b> {cl(short(D["sheet"][i][1]))}</p></div>''','tight' if i in('kkuri','mongi','kori') else '',f'--c:{g["c"]};gap:3.6mm'))
T.append(P('''<h1>수업에서 이렇게 써 보세요</h1><p class="lead">태블릿 게임은 혼자 하기가 기본이지만, 전체 활동 → 개인 활동 → 인쇄 활동으로 이으면 한 차시 수업이 됩니다.</p>'''+tb(['40분 수업','하는 일'],[['다 함께 10분','전자칠판에 게임을 띄우고 반 전체가 말로 맞힙니다. 오늘 배울 낱말과 문장을 말로 먼저 만납니다.'],['혼자서 20분','「학생 고르기」에서 이름을 고른 뒤, 태블릿으로 자기 수준에 맞는 단계를 풉니다.'],['마무리 10분','활동지 1쪽을 풀거나, 「내 낱말장」에서 낱말 3개를 골라 공책에 문장을 씁니다.']])+'''
<div><h2>운영할 때 알아 둘 점</h2><ul><li><b>처음 한 번은 같이:</b> 첫 시간에는 선생님이 화면을 띄우고 놀이 순서를 한 번 보여 주면, 다음부터는 학생이 혼자 시작합니다.</li><li><b>도움말은 줄여 가기:</b> 처음에는 학생의 말 도움말을 켜고, 익숙해지면 도움말 없이 도전하게 합니다.</li><li><b>시작 단계 찾기:</b> 콩이·토리·코리·몽이·꾸리는 짧은 문제로 출발 단계를 추천해 줍니다. 전입 첫날 수준을 가늠할 때도 참고가 됩니다.</li><li><b>이어폰:</b> 듣기가 중요한 토리·두리·코리·몽이·똘이·디펜스는 이어폰을 쓰면 한 교실에서 여러 명이 동시에 할 수 있습니다.</li><li><b>하교 전 5분:</b> 꾸리의 「우리 반 알림장」으로 진짜 내일 준비물을 한 번 싸 보게 합니다. 선생님이 고른 준비물이 다섯 글자 번호로 나옵니다.</li><li><b>기록 확인:</b> 주 1회 「학생 기록」을 열어 자주 틀린 낱말을 모아 두면 받아쓰기와 복습 자료가 됩니다.</li></ul></div>
<div class="box"><h3>게임의 초급·중급·고급</h3>게임 안에서 쉬운 것부터 차례를 매긴 이름입니다. 학교에서 쓰는 한국어 단계와 다를 수 있으니, 학생이 실제로 해 보는 모습을 보고 고쳐 주세요.</div>'''))
FQ=[('기록이 사라졌어요.','기록은 그 기기의 브라우저에 저장됩니다. 다른 기기를 쓰거나, 시크릿 창을 쓰거나, 브라우저 기록을 지우면 보이지 않습니다. 학생마다 같은 기기를 쓰게 하고, 게임의 결과 코드나 기록 백업으로 옮겨 주세요.'),('태블릿이 한 대뿐이에요.','전자칠판에 띄워 반 전체가 함께 하거나, 2~3명이 한 화면으로 하는 누리 방탈출, 똘이 탐정단의 모둠 대결을 씁니다. 남은 학생은 같은 게임의 활동지를 풀다가 차례로 바꿉니다.'),('소리가 나오지 않아요.','기기의 소리와 무음 스위치를 확인하고, 게임 화면의 소리 단추를 눌러 보세요. 크롬이나 엣지에서 다시 열어 보는 것도 방법입니다.'),('따라 말하기에서 녹음이 되지 않아요.','브라우저가 마이크를 막고 있을 때가 많습니다. 주소창 옆 사이트 설정에서 마이크를 「허용」으로 바꾼 뒤 화면을 새로 고쳐 주세요. 마이크 없이도 다시 듣기와 천천히 듣기는 할 수 있습니다.'),('화면이 예전 모습으로 보여요.','인터넷에 연결한 뒤 화면을 새로 고쳐 주세요. 그래도 같으면 창을 모두 닫았다가 다시 엽니다.'),('우리 반 낱말을 넣을 수 있나요?','토리 낚시왕과 콩이 블록은 선생님 화면의 「우리 반 낱말」에 반 친구 이름이나 이번 주 낱말을 넣으면 그 낱말로 문제가 나옵니다. 꾸리는 「우리 반 알림장」에서 내일 준비물을 고릅니다.')]
T.append(P('<h1>자주 묻는 질문</h1>'+''.join(f'<div class="box"><h3>{a}</h3>{b}</div>' for a,b in FQ)+'<p>문의: 서울영림초등학교 오증교 (ohjk27@gmail.com)</p>'))
# ---------- 학생용
S=[cover('s','태블릿 게임<br>가이드북<br>학생용','태블릿으로 하는 한국어 게임 13가지. 혼자서도 할 수 있어요!')]
S.append(P('''<h1>안녕! 이렇게 시작해요</h1><img class="shot" src="j/home.jpg" style="height:72mm;object-fit:cover;object-position:top"><div class="two"><div><h2>시작하기</h2><ol><li>찡쌤의 한국어 게임을 열어요.</li><li>오른쪽 위 「학생 고르기」에서 내 이름을 눌러요.</li><li>위쪽 「태블릿 게임」에서 하고 싶은 게임을 눌러요.</li><li>도움말 언어를 골라요.</li><li>게임을 해요!</li></ol></div><div><h2>알아 두면 좋아요</h2><ul><li>늘 같은 태블릿으로 해요. 그래야 내 기록이 남아요.</li><li>이어폰을 쓰고 소리를 잘 들어요.</li><li>게임을 잘하면 한국어 여권에 도장이 찍혀요.</li><li>어려우면 「천천히」를 눌러요.</li></ul></div></div>'''+tb(['한국어','中文','English'],[['「학생 고르기」에서 내 이름을 눌러요.','在“选择学生”里点你的名字。','Tap your name in “Choose student.”'],['도움말 언어를 골라요.','选择提示语言。','Choose your help language.'],['늘 같은 태블릿으로 해요.','每次都用同一台平板。','Always use the same tablet.'],['이어폰을 써요.','戴上耳机。','Use earphones.'],['어려우면 선생님을 불러요.','觉得难就叫老师。','If it’s hard, call your teacher.']]),'st'))
KD={'kongi':('떨어지는 자음과 모음 블록을 쌓아 글자를 만들어요.',['이름을 쓰고 「시작 단계 찾기」를 눌러요.','블록을 놓을 칸을 눌러요. ㄴ + ㅏ = 나','오늘의 낱말 세 개를 만들면 성공!','만든 낱말을 손가락으로 따라 써요.'],'자음·모음, 받침(바 + ㅂ = 밥), 겹받침(닭)','처음에는 「천천히 놀이」를 해요. 누를 때만 블록이 내려와요.','자음과 모음을 쌓아 글자를 만들어요.'),
'duri':('두더지 두리가 흙 블록 뒤에 그림을 숨겼어요. 무엇일까요?',['주제를 골라요. 처음에는 「인사·기분」, 「학교」가 좋아요.','아래쪽 「놀이 시작!」을 눌러요.','흙 블록이 열리면 그림을 보고 낱말을 골라요.','정답 낱말을 소리 내어 읽어요.'],'학교, 숫자, 색깔, 요일, 음식, 동물, 명절','블록이 많이 남았을 때 맞히면 별 3개! 모르면 소리를 들어 봐요.','숨은 그림을 보고 낱말을 맞혀요.'),
'fishing':('소리를 잘 듣고 맞는 물고기를 낚아요.',['이름을 쓰고 「시작 단계 찾기」를 눌러요.','소리를 듣고 맞는 물고기를 눌러요.','물고기가 물면 릴을 감아요. 틀리면 장화가 나와요!','끝나면 낚은 낱말을 따라 써요.'],'가·나·다, 곰/고, 달/딸/탈, 반대말, 수수께끼','잘 안 들리면 「느리게 듣기」를 눌러요. 두 번 틀리면 정답 물고기가 반짝여요.','소리를 듣고 물고기를 낚아요.'),
'gyuli':('가족이 쪽지를 줬어요. 알맞은 가게에서 물건을 사 와요.',['내 이름과 도움말 언어를 골라요.','쪽지를 읽어요.','동네 지도에서 가게를 찾아 물건을 사요.','집에 돌아오면 도장을 받아요!'],'빵집, 약국, 문구점, “우유 주세요.”, “얼마예요?”','쪽지를 다시 보고 싶으면 「쪽지 보기」를 눌러요.','쪽지를 보고 가게에서 물건을 사요.'),
'miri':('우리 반 단톡방에 초대되었어요! 톡을 읽고 답장을 골라요.',['내 이름과 온 나라를 골라요.','초급 1편 「첫 알림」부터 시작해요.','톡을 읽고 알맞은 답장을 골라요. 막히면 미리 힌트!','끝나면 별과 스티커를 받아요.'],'인사, 부탁, 거절, 사과, 위로, 존댓말','친구에게는 “고마워!”, 선생님께는 “감사합니다!” 사진은 물어보고 올려요.','단톡방에서 알맞은 답장을 골라요.'),
'kkuri':('아기 캥거루 꾸리와 내일 가방을 싸요.',['저학년·중학년·고학년 준비에서 하나를 골라요. 요일을 눌러요.','알림장을 읽어요.','방에서 필요한 물건을 찾아 가방에 넣어요.','학교에서 알맞은 말을 골라 말해요.'],'“풀을 가져오세요.”, “가위를 안 가져왔어요. 빌릴 수 있어요?”','하루를 마치면 열쇠고리를 받아요. 막히면 「도움」을 눌러요.','알림장을 읽고 가방을 싸요.'),
'songi':('고슴도치 송이가 낱말 블록을 밀어요. 문장을 만들면 숲의 규칙이 바뀌어요!',['초급 1판부터 시작해요.','화살표로 송이를 움직여 블록을 밀어요.','블록이 한 줄이 되면 문장이 빛나요.','보물에 닿으면 성공!'],'이/가, 은/는, 을/를, 안, -고·-면·-지만','받침이 있으면 「이·은·을」, 없으면 「가·는·를」! 막히면 「힌트」나 「되돌리기」를 눌러요.','낱말 블록을 밀어 문장을 만들어요.'),
'defense':('모르는 말 몬스터가 와요! 알맞은 낱말을 알려 주면 친구가 돼요.',['내 이름을 골라요.','학년과 과목을 골라요. 1단계를 눌러요.','소리 탑, 뜻 탑, 문장 탑에서 낱말을 골라요.','마지막에 보스 몬스터도 친구로 만들어요!'],'교과서에 나오는 낱말(더하기, 관찰하다, 지도, 문장)','연속으로 맞히면 점수를 더 받아요. 초급에서는 몬스터가 기다려 줘요.','몬스터에게 교과서 낱말을 알려 줘요.'),
'mongi':('구름 요리사 몽이와 알에게 말을 먹여요. 어떤 동물이 나올까요?',['알을 하나 골라요. 먹일 말을 여섯 개 골라요.','소리를 듣고 맞는 그림을 눌러요.','빈칸에 맞는 말을 골라 문장을 만들고, 말해요.','태어난 동물에게 이름을 지어 주고 소개해요!'],'뛰어요, 커요, 반짝반짝, “꼬리가 길어요.”','다른 말을 먹이면 다른 동물이 나와요. 동물 도감 24칸을 채워 봐요.','알에게 말을 먹여 동물을 키워요.'),
'kori':('아기 코끼리 코리의 말을 듣고 물건을 제자리에 놓아요.',['이름을 쓰고 「시작 단계 찾기」를 눌러요.','말을 듣고, 물건을 끌어 그 자리에 놓아요.','정리가 끝나면 묻고 답하고 문장을 만들어요.','별을 모아 내 방을 꾸며요!'],'위·아래·옆·사이, 넣다·걸다, “책을 책상 위에 놓으세요.”','잘 안 들리면 느리게 들어요. 두 번 틀리면 알맞은 자리가 반짝여요.','말을 듣고 물건을 제자리에 놓아요.'),
'dali':('달토끼 달이와 배를 타고 봄·여름·가을·겨울 섬을 여행해요.',['이름을 쓰고 달이와 인사해요.','계절 섬을 골라요.','명절 미션을 풀고, 우리 나라와 비교해 말해요.','네 섬을 다 돌면 인증서를 받아요!'],'설날(세배·윷놀이), 단오(그네), 추석(송편), 동지(팥죽)','이렇게 말해 봐요. “같아요.”, “우리 나라는 달라요.”','섬을 여행하며 한국 명절을 배워요.'),
'ttori':('부엉이 단장 똘이와 학교 사건을 풀어요. 누가 거짓말을 했을까요?',['탐정 이름을 정하고 수준을 골라요.','사건 파일을 열어요.','증언을 읽고 들어요. 그림을 눌러 단서를 찾아요.','추리 보고서를 완성하면 사건 해결!'],'듣고 읽는 힘, “왜냐하면 비가 왔기 때문이에요.”','듣기가 어려우면 초급을 골라요. 글자가 먼저 보여요.','증언을 듣고 읽으며 사건을 풀어요.'),
'nuri':('밤에 학교에 갇혔어요! 고양이 누리와 자물쇠를 풀고 탈출해요.',['이름을 쓰고 수준을 골라요.','학교 지도에서 장소를 골라요.','단서를 찾고 자물쇠를 풀면 글자 열쇠를 받아요.','글자 열쇠 12개로 교문 암호를 만들면 탈출!'],'“화장실에 가도 돼요?”, 숫자 읽기, 높임말, 급식 인사','한 번에 장소 3곳씩 해요. 친구 2~3명이 함께 해도 돼요.','한국어 자물쇠를 풀고 학교에서 탈출해요.')}
SP={i:4+k//2 for k,i in enumerate(ORD)}
S.append(P('<h1>게임 13가지</h1><p class="lead">한글을 처음 배우면 콩이와 토리부터 해 봐요.</p>'+tb(['게임','무엇을 해요?','쪽'],[[N(i),KD[i][4],SP[i]] for i in ORD])+'''<div class="two"><div class="box"><h2>따라 말하기</h2><ol><li>게임 화면 위쪽 「따라 말하기」를 눌러요.</li><li>「듣기」나 「천천히」로 잘 들어요.</li><li>「따라 말하기」를 누르고 말해요. 처음에는 마이크 「허용」을 눌러요.</li><li>「내 목소리」를 눌러 들어 봐요.</li></ol></div><div class="box"><h2>내 낱말장</h2><ol><li>위쪽 메뉴에서 「내 낱말장」을 눌러요.</li><li>연습하기를 눌러요. 듣고, 따라 말해요.</li><li>알면 「알아요」, 어려우면 「더 볼래요」를 눌러요.</li></ol></div></div>''','st','font-size:11pt'))
def sg(i):
    k=KD[i];return f'<article class="sg" style="--c:{G[i]["c"]}"><header><h2>{N(i)}</h2><p>{k[0]}</p></header><div class="b"><div><img class="shot" src="j/{i}2.jpg"><p class="cap">{CAP[i][1]}</p></div><div><b>이렇게 해요</b>{ol(k[1])}<p class="n"><b>이런 말을 배워요</b><br>{k[2]}</p><p class="n"><b>꼭 알아요</b><br>{k[3]}</p></div></div></article>'
WT=[('시작','开始','Start'),('다음','下一个','Next'),('다시 하기','重新开始','Try again'),('힌트 / 도움','提示 / 帮助','Hint / Help'),('듣기','听','Listen'),('천천히','慢慢地','Slowly'),('따라 말하기','跟读','Repeat after me'),('내 낱말장','我的词汇表','My vocabulary list'),('단계','关卡 / 阶段','Level'),('정답','正确答案','Correct answer'),('별','星星','Star'),('도감','图鉴','Collection book'),('설정','设置','Settings'),('그만하기','结束','Stop')]
for k in range(0,12,2):S.append(P(sg(ORD[k])+sg(ORD[k+1])))
S.append(P(sg(ORD[12])+'''<div class="box" style="background:#fff1c9;font-size:12pt"><h2>우리의 약속</h2><ul><li>내 이름을 고르고 게임을 시작해요.</li><li>늘 같은 태블릿을 써요. 조심히 써요.</li><li>이어폰을 쓰고 소리를 잘 들어요.</li><li>끝나면 오늘 배운 낱말 3개를 공책에 써요.</li></ul></div><div class="box" style="font-size:12pt"><h2>도움이 필요할 때</h2><ul><li>어려우면 「천천히」나 「힌트」를 눌러요.</li><li>도움말 언어를 켜면 우리 나라 말로 뜻을 볼 수 있어요.</li><li>소리가 안 나오면 소리 단추와 이어폰을 확인해요.</li><li>그래도 어려우면 선생님을 불러요. “선생님, 도와주세요!”</li></ul></div>'''))
S.append(P('<h1>화면에 자주 나오는 말</h1>'+tb(['한국어','中文','English'],WT)+'<p class="lead">모르는 말이 있으면 여기에서 찾아봐요.</p>','st'))
CH='''()=>[...document.querySelectorAll('.p')].map((p,i)=>{const r=p.getBoundingClientRect(),lim=r.bottom-(p.classList.contains('cv')?40:58);let m=0,x=0;p.querySelectorAll('*').forEach(e=>{if(e.closest('.ft'))return;const q=e.getBoundingClientRect();m=Math.max(m,q.bottom);x=Math.max(x,q.right)});return [i+1,Math.round(lim-m),x>r.right+1?'가로':'',[...p.querySelectorAll('img')].some(g=>!g.naturalWidth)?'그림':''].join(' ')}).join(' | ')'''
with sync_playwright() as p:
    b=p.chromium.launch()
    for n,ps,t in(('tablet-teacher',T,'태블릿 게임 가이드북 (교사용)'),('tablet-student',S,'태블릿 게임 가이드북 (학생용)')):
        open(n+'.html','w').write(wrap(ps,t).replace('__SITE__',SITE).replace('__WORK__',WORK));q=b.new_page(viewport={'width':794,'height':1123});q.goto('file://'+WORK+'/'+n+'.html');q.wait_for_timeout(1500);q.emulate_media(media='print')
        print(n,len(ps),q.evaluate("document.fonts.check('12px J')&&document.fonts.check('12px N')"),q.evaluate(CH));q.pdf(path=n+'.pdf',prefer_css_page_size=True,print_background=True,tagged=True);q.close()
    b.close()
