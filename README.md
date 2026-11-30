# makesite
make site with claude code

## dradam-portfolio

닥터아담(Dr.Adam) 자사몰 메인 페이지를 분석하고 다시 기획해 본 **비공식 포트폴리오**입니다. 실제 브랜드의 사이트가 아니며, 주문·결제·회원가입은 브라우저 안에서만 동작하고 실제로 처리되지 않습니다. 닥터아담·아담웍스와 상품은 실제 브랜드를 바탕으로 이름과 구성을 바꾼 가상의 것입니다.

모토: **챙기는 수고는 저희가 할게요. 한 잔만 드세요.** 사람들이 중요하게 여기는 일·피부·나이·잠을 매일 챙기는 수고를, 무엇을 언제 마실지 정해 주고 다 마실 때쯤 다시 보내는 서비스로 덜어 줘요.

- `dradam-portfolio/index.html` — 분석·개선 제안 페이지 (먼저 여는 곳)
  - 회사 이해(매출·목표·연표·사업 구조·경쟁 지형), 고객 이해(페르소나·여정 지도), 가치 조사(한국 사람들이 중요하게 여기는 것, 출처 포함), 문제 정의 P1~P6, 개선안 ①~⑦, 검증 계획과 가정한 숫자, 90일 실행 계획, 출처와 한계
- `dradam-portfolio/mockup.html` — 모바일 우선 메인 개선 시안
- `dradam-portfolio/checkout.html` + `order.js` — 장바구니·주문서·루틴 정기배송·가입 쿠폰이 실제로 동작하는 시안 (테스트 `node --test`)
  - 개선 포인트: 맨 위 '개선 포인트 보기' 버튼, 또는 주소 끝에 `?notes` / `#notes`
  - 광고 랜딩: 주소 끝에 `?c=work`, `?c=skin`, `?c=age`, `?c=sleep`을 붙이면 그 가치 탭이 열린 채 시작
  - 주요 개선 ①~⑦: 약속 한 문장으로 여는 첫 화면, 일·피부·나이·잠으로 고르기, 상품 이름 한 가지 방식, 원료 기준 효능과 근거, 하루 세 잔 정기배송과 가입 쿠폰, 장바구니·주문서·도착 시각 약속, 예시 후기
- `dradam-portfolio/product.html` — 핑키 상품 상세 시안 (한 번 구매·루틴 정기배송)
- 부록: `ads.html` 숏폼 광고 기획 · `crm.html` 재구매 메시지 설계 · `copy.html` 표현 체크리스트 초안 · `summary.html` 지원서용 A4 한 장 요약(인쇄·PDF 저장)
- `dradam-portfolio/references.html` — 디자인 기준 Blue Bottle Coffee에서 배운 것, 그리고 처음에 직접 열어 본 식음료 공식 사이트 100곳의 관찰 메모
- `dradam-portfolio/images/stock/` — 찻잔·원물 사진 (Wikimedia Commons 자유 라이선스, 출처는 `CREDITS.md`)
- 디자인: 미국 Blue Bottle Coffee 공식 사이트를 기준으로 삼았어요. 흰 바탕과 옅은 회색 띠, Pretendard 한 가족, 작은 제목, 2px 모서리 버튼, 회색 타일 위 상품. 글꼴(OFL)은 `fonts/`에 함께 넣었어요
- `dradam-portfolio/images/` — 실제 상품 사진을 넣는 자리 (넣는 법 안내 포함, 공개 사이트에는 올리지 않기)
- 여는 법: `dradam-portfolio/index.html`을 브라우저로 열기
- 기획: 장민욱 / 구현: Claude Code 활용
- 상품명과 가격은 2026년 10월 dreve.co.kr 화면을, 회사 정보는 2026년 10월 공개 자료를 참고했습니다.
