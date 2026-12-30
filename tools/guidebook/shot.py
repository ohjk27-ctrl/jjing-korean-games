import os;SITE=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'));WORK=os.getcwd()
import sys
from playwright.sync_api import sync_playwright
W=1180;H=760
FAKE="""(()=>{const v=[{lang:'ko-KR',name:'k',default:true,localService:true,voiceURI:'k'}];try{Object.defineProperty(speechSynthesis,'getVoices',{value:()=>v,configurable:true})}catch(e){}speechSynthesis.speak=u=>setTimeout(()=>{u.onstart&&u.onstart({});setTimeout(()=>u.onend&&u.onend({}),300)},10)})()"""
def go(b,g):
    q=b.new_page(viewport={'width':W,'height':H},device_scale_factor=1.5);q.add_init_script(FAKE);q.goto(f'http://localhost:8790/play/{g}/');q.wait_for_timeout(1300);return q
def T(q,t):q.get_by_text(t).first.click(timeout=4000);q.wait_for_timeout(900)
def C(q,s,**k):q.locator(s).first.click(timeout=4000,**k);q.wait_for_timeout(900)
def snap(q,n):q.wait_for_timeout(700);q.screenshot(path=f's/{n}.png')
def f_kongi(q):snap(q,'kongi1');T(q,'첫 글자');snap(q,'kongi2')
def f_duri(q):snap(q,'duri1');C(q,'.topics button:nth-of-type(2)');C(q,'#start',force=True);q.wait_for_timeout(4500);snap(q,'duri2')
def f_fishing(q):snap(q,'fishing1');T(q,'글자 소리 낚기');q.wait_for_timeout(1500);snap(q,'fishing2')
def f_gyuli(q):
    snap(q,'gyuli1');C(q,'#go')
    for _ in range(5):
        if q.locator('button:visible',has_text='다음').count():q.locator('button:visible',has_text='다음').first.click();q.wait_for_timeout(900)
    q.locator('button:visible',has_text='다녀오겠습니다').first.click();q.wait_for_timeout(1800);snap(q,'gyuli2')
def f_miri(q):
    q.fill('#in-name','하오');snap(q,'miri0');C(q,'#b-start');snap(q,'miri1');C(q,'.epc');q.wait_for_timeout(800);q.get_by_text('알겠어요! 시작').first.click(force=True)
    for _ in range(14):
        q.wait_for_timeout(700)
        if q.locator('#ffwd,.fake').count():
            try:q.locator('button.fake').first.click(timeout=500)
            except Exception:pass
    snap(q,'miri2')
def f_kkuri(q):snap(q,'kkuri1');q.evaluate("const v=JSON.parse(localStorage['kkuri-bag-v0']||'{}');v.tut=1;v.lang=0;localStorage['kkuri-bag-v0']=JSON.stringify(v)");q.reload();q.wait_for_timeout(900);C(q,'[data-day="1"]');snap(q,'kkuri3');C(q,'[data-go=room]');snap(q,'kkuri2')
def f_songi(q):C(q,'#enter');snap(q,'songi1');[C(q,f'.pad [data-d="{d}"]') for d in('1,0','0,1')];snap(q,'songi2')
def f_defense(q):
    q.locator('input:visible').first.fill('하오');T(q,'추가하기');T(q,'하오');snap(q,'defense1');C(q,'.stg');snap(q,'defense3')
    T(q,'몬스터 만나러 가기');q.wait_for_timeout(5000);snap(q,'defense2')
def f_mongi(q):snap(q,'mongi1');C(q,'.eggs button');[q.locator('#game button:visible').nth(i).click() for i in(2,3,7)];snap(q,'mongi2')
def f_kori(q):T(q,'이름 없이 하기');snap(q,'kori1');C(q,'.rm >> nth=-4');T(q,'같이 정리해요!');snap(q,'kori2')
def f_dali(q):q.locator('input:visible').first.fill('하오');snap(q,'dali1');q.locator('.chip',has_text='중국').first.click();q.wait_for_timeout(400);q.evaluate("document.querySelector('[data-a=start]').click()");q.wait_for_timeout(1500);snap(q,'dali2')
def f_ttori(q):T(q,'나중에 할게요');snap(q,'ttori1');T(q,'다음 추천');q.evaluate('scrollTo(0,0)');snap(q,'ttori2')
def f_nuri(q):
    q.locator('input:visible').first.fill('하오');snap(q,'nuri1');C(q,'#bGo');q.get_by_text('한국어를 처음 배워요').first.click(force=True);q.wait_for_timeout(1300)
    q.get_by_text('알았어요!').first.click(force=True);q.wait_for_timeout(900);snap(q,'nuri3')
    if q.evaluate("typeof openRoom")=='function':q.evaluate("openRoom(0)")
    q.wait_for_timeout(900)
    a=q.get_by_text('알았어요!')
    if a.count() and a.first.is_visible():a.first.click(force=True);q.wait_for_timeout(800)
    snap(q,'nuri2')
with sync_playwright() as p:
    b=p.chromium.launch()
    for g in(sys.argv[1:] or 'kongi duri fishing gyuli miri kkuri songi defense mongi kori dali ttori nuri'.split()):
        q=go(b,g)
        try:globals()['f_'+g](q);print(g,'ok')
        except Exception as e:print(g,'X',str(e)[:260]);q.screenshot(path=f's/{g}-err.png')
        q.close()
    b.close()
