# 가이드북과 인쇄용 여권 만드는 도구
게임을 새로 넣으면 가이드북 네 권과 여권 PDF를 여기서 다시 만들어요. Python(playwright), Node, ImageMagick, poppler가 있어야 해요.

1. 저장소 폴더에서 `python3 -m http.server 8790`을 켜 두고, 저장소 밖 작업 폴더에서 아래를 차례로 실행해요. (`T`는 이 폴더)
2. 자료: `node $T/gd.js`(태블릿), `node $T/bd.js`(보드게임)
3. 그림
   - 태블릿 화면: `mkdir -p s j; python3 $T/shot.py`, 처음 화면은 `s/home.png`로 찍고, `s/*.png`를 폭 1100px JPG로 줄여 `j/`에 넣어요. 새 게임은 `shot.py`에 `f_<id>` 함수를 더해요.
   - 게임판: `img/bg/*-l.webp`를 `b/<이름>.jpg`로, 별이·모리는 A3 게임판 PDF를 `b/byeori.jpg`, `b/mori.jpg`로. 카드 두 장 그림은 `b/c-school2.jpg`, `b/c-byeori2.jpg`, `b/c-mori2.jpg`.
4. 만들기: `python3 $T/gb.py`(태블릿 교사용·학생용), `python3 $T/gbb.py`(보드게임 교사용·학생용), `python3 $T/passport.py`(여권·수료증)
   - 새 게임은 `gb.py`의 `CAP`·`ST`·`OV`·`KD`, `gbb.py`의 `OV`·`S0`(규칙이 다른 게임은 따로 두 쪽), `passport.py`의 `COL`에 한 줄씩 더하고, 글 속 게임 수도 맞춰요.
   - 실행하면 쪽마다 아래 여백이 나와요. 0보다 작으면 글이 넘친 거예요. PDF를 그림으로 바꿔 모든 쪽을 눈으로 봐요.
5. `guide/*.pdf`, `play/box/pdf/passport.pdf`에 넣고, `index.html`의 `GDB`(용량·쪽수)와 `SZ.passport`를 고쳐요.
