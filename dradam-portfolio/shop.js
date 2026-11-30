/* =========================================================
   [수정] 닥터아담 시안 데이터와 공통 화면 코드 (mockup.html, product.html, checkout.html)
   - 상품·가격·이름을 여기서 바꾸면 카드, 장바구니, 주문서가 함께 바뀌어요.
   - 상품은 모두 가상이에요. 원료 설명은 조사한 사실과 출처만 써요.
   ========================================================= */
const PRODUCTS = {
  yellow: { tone: 'yellow', nick: '옐로', line: '아침 근무 전', name: '호박 녹차',       made: '단호박 · 녹차',                     caffeine: '카페인 있음', price: 19800, was: 32000, flags: ['BEST'], when: '일을 시작하기 전 한 잔' },
  pink:   { tone: 'pink',   nick: '핑키', line: '오후 근무 전', name: '바나바 수국잎차', made: '바나바잎 · 돼지감자 · 여주 · 수국잎', caffeine: '무카페인',    price: 19800, was: 32000, flags: ['BEST'], when: '점심 뒤, 단 디저트 대신', page: 'product.html' },
  black:  { tone: 'black',  nick: '차코', line: '단 음료 대신', name: '검은콩 보리차',   made: '검은콩 · 볶은 보리',               caffeine: '무카페인',    price: 19800, was: 32000, flags: [],       when: '물처럼 자주, 달지 않게' },
  moon:   { tone: 'moon',   nick: '보라', line: '잠들기 전',    name: '캐모마일 대추차', made: '캐모마일 · 대추',                  caffeine: '무카페인',    price: 19800, was: 32000, flags: ['NEW'],  when: '하루를 마무리하는 한 잔' },
  set3:   { tone: 'yellow', nick: '',     line: '하루 세 잔',   name: '하루 루틴 세트',   made: '옐로 · 핑키 · 보라',               caffeine: '',            price: 59400, was: null,  flags: [],       when: '아침 근무 전 · 오후 근무 전 · 잠들기 전' },
};
/* 예전 주소(?items=set5)로 들어와도 열리게 */
PRODUCTS.set5 = PRODUCTS.set3;

/* [수정] 상품 사진 — Wikimedia Commons 자유 라이선스 원물·찻잔 사진 (출처 images/stock/CREDITS.md).
   상품 사진이 아니라 원물과 차를 보여 주는 사진이에요. 실제 상품 사진을 쓰려면 images 폴더에
   "id.jpg"(예: pink.jpg)를 넣고 PRODUCT_PHOTOS를 true로 바꾸세요 (공개 사이트에는 올리지 않기). */
const PRODUCT_PHOTOS = false;
const PHOTO = {
  yellow: ['kabocha.jpg', '반으로 자른 단호박'],
  pink:   ['herbal_glass.jpg', '유리잔에 담긴 황금빛 허브차'],
  black:  ['barley_tea.jpg', '유리 머그에 담긴 보리차와 볶은 보리'],
  moon:   ['herbal_bag.jpg', '티백과 함께 놓인 허브차 한 잔'],
  set3:   ['tea_table.jpg', '찻잔과 간식이 놓인 테이블'],
};

/* [수정] 가치로 고르기 — 한국 사람들이 중요하게 여기는 것(조사: index.html#values)과 그에 맞는 한 잔.
   표현 기준(식품표시광고법 제8조): 한 잔의 효과를 약속하지 않아요. 원료에 대해 식약처가 인정한 문구는 그대로,
   그 밖의 내용은 연구 조건과 함께 '연구 결과가 있어요'로 옮겨요. '노화방지'·'저속노화'는 식품 광고에 쓰지 않아요. */
const VALUES = [
  { id: 'work',  alias: ['swell'], label: '일', title: '일이 잘 풀리는 하루', pick: 'yellow',
    lead: '자리에 앉아 일을 시작하기 전, 고소한 한 잔으로 하루를 열어요.',
    facts: [
      '녹차에는 카페인과 L-테아닌이 함께 들어 있어요. 카페인 40mg과 L-테아닌 97mg을 함께 먹은 성인에게서 주의를 옮겨 가는 과제의 정확도와 또렷함이 높아졌다는 연구 결과가 있어요.',
      'L-테아닌은 식약처가 ‘스트레스로 인한 긴장 완화에 도움을 줄 수 있음’으로 인정한 기능성 원료예요.',
    ],
    srcs: [
      { s: 'Giesbrecht 외, 2010', u: 'https://www.researchgate.net/publication/47643925_The_combination_of_L-theanine_and_caffeine_improves_cognitive_performance_and_increases_subjective_alertness' },
      { s: '하이닥 · L-테아닌', u: 'https://news.hidoc.co.kr/news/articleView.html?idxno=26234' },
    ] },
  { id: 'skin',  alias: ['sugar'], label: '피부', title: '거울 앞에서 편안한 얼굴', pick: 'pink',
    lead: '점심 뒤 단 디저트가 당길 때, 설탕 없이 은은하게 단 수국잎차로 바꿔요.',
    facts: [
      '수국잎 열수추출물은 식약처가 ‘피부 보습에 도움을 줄 수 있음’, ‘자외선에 의한 피부 손상으로부터 피부 건강 유지에 도움을 줄 수 있음’으로 인정한 기능성 원료예요.',
      '바나바잎 추출물과 미숙여주주정추출분말은 식약처가 ‘식후 혈당 상승 억제에 도움을 줄 수 있음’으로 인정한 기능성 원료예요.',
    ],
    srcs: [
      { s: '코스모닝 · 수국잎 열수추출물', u: 'https://www.cosmorning.com/news/article.html?no=42983' },
      { s: '약사공론 · 바나바잎 추출물', u: 'https://www.kpanews.co.kr/news/articleView.html?idxno=536999' },
      { s: '팜뉴스 · 미숙여주주정추출분말', u: 'https://www.pharmnews.com/news/articleView.html?idxno=102247' },
    ] },
  { id: 'age',   alias: ['diet', 'fresh'], label: '나이', title: '10년 뒤에도 지금처럼', pick: 'black',
    lead: '달지 않고 카페인이 없어서, 단 음료가 생각날 때마다 물처럼 마셔요.',
    facts: [
      '세계보건기구(WHO)는 설탕 같은 유리당을 하루 섭취 열량의 10% 아래로 줄이라고 권고해요. 이 차에는 설탕을 넣지 않았어요.',
      '보리차는 볶은 보리를 우린 차라 카페인이 없어요. 검은콩 껍질에는 안토시아닌이 들어 있어요.',
    ],
    srcs: [
      { s: 'WHO · 당류 섭취 권고', u: 'https://www.who.int/news/item/04-03-2015-who-calls-on-countries-to-reduce-sugars-intake-among-adults-and-children' },
      { s: '위키트리 · 보리차', u: 'https://www.wikitree.co.kr/articles/1028086' },
      { s: 'YTN · 검은콩 안토시아닌', u: 'https://www.ytn.co.kr/_ln/0115_202310051839268866' },
    ] },
  { id: 'sleep', alias: [], label: '잠', title: '내일을 위한 밤', pick: 'moon',
    lead: '카페인이 없는 캐모마일과 대추로 하루를 마무리해요.',
    facts: [
      '잠을 잘 못 자던 산후 여성 80명이 캐모마일 차를 2주 동안 마셨을 때 수면 관련 점수가 나아졌다는 연구 결과가 있어요. 4주 뒤에는 차이가 없었어요.',
      '캐모마일 차는 찻잎이 아니라 꽃을 우린 허브차라 카페인이 없어요.',
    ],
    srcs: [
      { s: 'Chang·Chen, 2016', u: 'https://pubmed.ncbi.nlm.nih.gov/26483209/' },
      { s: 'Sleep Foundation · 캐모마일', u: 'https://www.sleepfoundation.org/sleep-aids/does-chamomile-tea-make-you-sleep' },
    ] },
];
const valueOf = id => VALUES.find(v => v.id === id || v.alias.includes(id));

/* [수정] 하루 루틴 세 잔 (정기배송 묶음) */
const ROUTINE = [
  { time: '아침 근무 전', pick: 'yellow' },
  { time: '오후 근무 전', pick: 'pink' },
  { time: '잠들기 전',    pick: 'moon' },
];

/* [수정] 예시 후기 — 모두 가상이에요. 실제 고객 후기를 받으면 바꿔요.
   몸의 변화를 말하는 체험담은 넣지 않아요(체험기 광고는 소비자 기만 광고가 될 수 있어요). 맛·습관·배송만 적어요. */
const REVIEWS = [
  { pick: 'yellow', stars: 5, who: '30대 · 회사원',   text: '출근해서 컴퓨터 켜는 동안 한 잔 우려요. 고소해서 아침 커피 한 잔을 이걸로 바꿨어요.' },
  { pick: 'pink',   stars: 5, who: '20대 · 디자이너', text: '점심 먹고 카페 가는 대신 자리에서 마셔요. 설탕 없이도 은은하게 달아서 신기해요.' },
  { pick: 'moon',   stars: 4, who: '40대 · 자영업',   text: '정기배송이라 떨어질 걱정이 없어요. 4주마다 알아서 오고, 바쁜 달엔 한 번 건너뛰었어요.' },
  { pick: 'black',  stars: 5, who: '30대 · 개발자',   text: '탄산음료 대신 텀블러에 담아 다녀요. 약속한 시간 전에 도착해서 좋았어요.' },
];

/* ===== 여기부터는 화면을 그리는 공통 코드예요 ===== */
const ARROW = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
const $ = id => document.getElementById(id);
const won = n => n.toLocaleString('ko-KR') + '원';
const off = p => (p.was ? Math.round((1 - p.price / p.was) * 100) : 0);

/* 상품 사진 */
function photo(id) {
  const [f, alt] = PHOTO[id] || PHOTO.set3;
  if (PRODUCT_PHOTOS) return `<img src="images/${id}.jpg" alt="${PRODUCTS[id].name}" loading="lazy" onerror="this.remove()">`;
  return `<img src="images/stock/${f}" alt="${alt}" loading="lazy">`;
}
/* 사진 타일 */
function stage(id, opts = {}) {
  const p = PRODUCTS[id];
  const flags = opts.plain ? '' : p.flags.map(f => `<span class="flag">${f}</span>`).join('');
  return `<div class="stage photo" data-tone="${p.tone}">${photo(id)}${flags ? `<div class="flags">${flags}</div>` : ''}</div>`;
}
const fullName = p => (p.nick ? p.nick + ' · ' : '') + p.name;
function names(p) {
  return `<p class="pline"><span class="dot" data-tone="${p.tone}"></span>${p.nick ? p.nick + ' · ' : ''}${p.line}</p>`;
}
function nameLink(p) {
  return p.page ? `<a class="pname-link" href="${p.page}">${p.name}</a>` : p.name;
}
function priceLine(p) {
  const pct = off(p);
  return `<p class="price"><b>${won(p.price)}</b>${p.was ? `<s>${won(p.was)}</s>` : ''}${pct ? `<em>${pct}%</em>` : ''}</p>`;
}
/* 상품 카드: 사진 + 이름·가격 + 원료 + 담기 */
function card(id) {
  const p = PRODUCTS[id];
  return `<article class="pcard">
    ${stage(id)}
    <div class="pmeta">
      ${names(p)}
      <div class="prow"><h3 class="pname">${nameLink(p)}</h3>${priceLine(p)}</div>
      <p class="when">${p.made}${p.caffeine ? ' · ' + p.caffeine : ''}</p>
    </div>
    <button type="button" class="btn line add" data-add="${id}" aria-label="${fullName(p)} 담기">담기</button>
  </article>`;
}
const starsHTML = n => `<span class="stars" role="img" aria-label="별점 5점 중 ${n}점">${'★'.repeat(n)}<i>${'★'.repeat(5 - n)}</i></span>`;

/* 주소 옵션: ?notes 개선 포인트, ?c= 광고 랜딩 */
/* 주소 뒤의 ?값: 주소로 전달되면 그대로 쓰고, 전달되지 않는 미리보기 환경에서는
   방금 누른 링크의 ?값을 탭 안에 기억해 두었다가 써요 */
const pageOf = u => u.pathname.split('/').pop() || 'index.html';
function rememberNav(url) {
  try { const u = new URL(url, location.href); if (/\.html$/.test(pageOf(u))) sessionStorage.setItem('dradam.nav.' + pageOf(u), u.search); } catch (_) { /* 저장이 막혀도 이동은 그대로 */ }
}
document.addEventListener('click', e => { const a = e.target.closest('a[href]'); if (a) rememberNav(a.href); }, true);
function navQuery() {
  if (location.search) return location.search;
  try { return sessionStorage.getItem('dradam.nav.' + pageOf(location)) || ''; } catch (_) { return ''; }
}
const params = new URLSearchParams(navQuery());

/* 시안 안내 토스트 */
const toastEl = $('toast');
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2400);
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-demo]');
  if (!el) return;
  e.preventDefault();
  toast(el.dataset.demo);
});

/* 모바일 메뉴 */
const menuBtn = $('menu-btn');
const nav = $('site-nav');
function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  nav.classList.toggle('open', open);
}
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
}

/* 개선 포인트 보기 (주소 끝에 #notes 또는 ?notes를 붙여 열면 처음부터 켜져요) */
const notesBtn = $('notes-toggle');
function setNotes(on) {
  notesBtn.setAttribute('aria-pressed', String(on));
  notesBtn.textContent = on ? '개선 포인트 숨기기' : '개선 포인트 보기';
  document.body.classList.toggle('show-notes', on);
  document.querySelectorAll('.note, .notes-only').forEach(n => { n.hidden = !on; });
}
notesBtn.addEventListener('click', () => setNotes(notesBtn.getAttribute('aria-pressed') !== 'true'));
if (location.hash === '#notes' || params.has('notes')) setNotes(true);

/* 스크롤하면 부드럽게 나타나기 (움직임 줄이기 설정이면 바로 보여요) */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);
const io = calm ? null : new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -6% 0px' });
function reveal() {
  document.querySelectorAll('[data-reveal]:not(.in)').forEach(el => (io ? io.observe(el) : el.classList.add('in')));
}
if (!calm) document.documentElement.classList.add('motion');

/* =========================================================
   [수정] 장바구니 · 1분 회원가입 쿠폰 (order.js의 OrderAPI를 써요)
   - 담기 → 실제로 담겨요(이 브라우저에 저장). 장바구니에서 금액과 도착 예정일을 바로 보여 줘요
   - 쿠폰 받기 → 가입 창(아무거나 입력해도 가입) → 1만원 쿠폰. 남은 시간이 1초마다 줄어요
   ========================================================= */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const thumb = id => `<span class="thumb" aria-hidden="true">${photo(id)}</span>`;
const shipText = pr => (pr.shipping ? won(pr.shipping) : pr.freeWhy === 'first' ? '무료 · 첫 주문' : '무료');
const X_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const OA = window.OrderAPI;
if (OA) {
  document.body.insertAdjacentHTML('beforeend', `<dialog class="drawer" id="cart" aria-labelledby="cart-title"><div class="drawer-in" id="cart-in"></div></dialog>
<dialog class="join" id="join" aria-labelledby="join-title"><div class="join-in" id="join-in"></div></dialog>`);
  const cartDlg = $('cart'), joinDlg = $('join'), C = OA.POLICY.coupon;
  const routineTotal = ROUTINE.reduce((s, r) => s + PRODUCTS[r.pick].price, 0);
  const cartLines = () => OA.cart.get().filter(l => PRODUCTS[l.id]).map(l => ({ id: l.id, qty: l.qty, name: PRODUCTS[l.id].name, price: PRODUCTS[l.id].price }));
  const qtyBox = l => `<div class="qty" role="group" aria-label="${l.name} 수량"><button type="button" data-q="-1" aria-label="하나 빼기">−</button><span>${l.qty}</span><button type="button" data-q="1" aria-label="하나 더하기">+</button></div>`;

  function renderCart() {
    const ls = cartLines(), saved = OA.prefs.zip(), zip = OA.regionOf(saved) ? saved : '04524';
    const q = OA.quote({ zip, mode: 'parcel' }), c = OA.coupons.valid();
    const pr = OA.price(ls, { coupon: c, first: OA.isFirstOrder() });
    const head = `<div class="drawer-head"><h2 id="cart-title">장바구니 <span>${OA.cart.count()}</span></h2><button type="button" class="icon-btn" data-close aria-label="장바구니 닫기">${X_ICON}</button></div>`;
    if (!ls.length) { $('cart-in').innerHTML = head + '<p class="cart-empty">장바구니가 비어 있어요.</p><a class="btn line" href="mockup.html#lineup" data-close>지킴차 보러 가기</a>'; return; }
    $('cart-in').innerHTML = `${head}
      <ul class="cart-lines">${ls.map(l => `<li data-id="${l.id}">${thumb(l.id)}<div><p class="nm">${fullName(PRODUCTS[l.id])}</p><p class="pr">${won(l.price * l.qty)}</p>${qtyBox(l)}</div></li>`).join('')}</ul>
      <div class="cart-eta"><p class="eta-main"><b>${q.text}</b></p>
        <p class="eta-sub">${q.region.sido} 기준 택배 · ${q.cutoffLabel} · <button type="button" class="linkish" data-zip>지역 바꾸기</button></p>
        <form class="zip-mini" id="zip-mini" hidden><label class="sr-only" for="zip-in">우편번호</label><input id="zip-in" inputmode="numeric" maxlength="5" placeholder="우편번호 5자리" autocomplete="postal-code"><button type="submit" class="btn sm">확인</button></form></div>
      <dl class="sum"><div><dt>상품 금액</dt><dd>${won(pr.subtotal)}</dd></div>${pr.coupon ? `<div class="minus"><dt>가입 쿠폰</dt><dd>−${won(pr.coupon)}</dd></div>` : ''}<div><dt>배송비</dt><dd>${shipText(pr)}</dd></div><div class="tot"><dt>결제 예정 금액</dt><dd>${won(pr.total)}</dd></div></dl>
      ${pr.freeLeft ? `<p class="hint">${won(pr.freeLeft)} 더 담으면 무료배송이에요.</p>` : ''}
      ${c ? `<p class="cart-coupon">${pr.coupon ? '가입 쿠폰을 썼어요' : `${won(c.minOrder)} 이상 담으면 가입 쿠폰을 써요`} · <span data-coupon-left></span></p>`
          : `<button type="button" class="coupon-cta" data-join><b>${won(C.amount)} 가입 쿠폰 받기</b>${pr.subtotal >= C.minOrder ? ` · 쓰면 ${won(pr.total - C.amount)}` : ` · ${won(C.minOrder)} 이상 구매 시`}</button>`}
      <a class="btn" href="checkout.html">${won(pr.total)} 주문하기</a>
      <a class="tlink" href="checkout.html?type=sub">정기배송으로 받기 · 늘 무료배송</a>`;
  }

  function renderJoin() {
    const m = OA.member.get(), c = OA.coupons.valid();
    const head = t => `<div class="join-head"><h2 id="join-title">${t}</h2><button type="button" class="icon-btn" data-close aria-label="닫기">${X_ICON}</button></div>`;
    $('join-in').innerHTML = m && c ? `${head(`${esc(m.name)}님, 쿠폰이 도착했어요`)}
      <div class="coupon-card"><p class="cc-amt">${won(c.amount)}</p><p class="cc-name">${c.name}</p>
        <p class="cc-cond">${won(c.minOrder)} 이상 구매 시 · 정기배송 첫 결제에도 써요</p>
        <p class="cc-end">${OA.couponEnds(c)} 사용</p><p class="cc-left" data-coupon-left aria-live="off"></p></div>
      <a class="btn" href="checkout.html?type=sub&amp;items=yellow,pink,moon">쿠폰 쓰고 루틴 시작하기 · ${won(routineTotal - c.amount)}</a>
      <button type="button" class="btn line" data-close>계속 둘러보기</button>`
    : `${head(m ? '쿠폰 다시 받기' : '1분 회원가입')}
      <p class="join-lede">가입하면 <b>${won(C.amount)} 쿠폰</b>을 바로 드려요. 받은 때부터 ${C.hours}시간 안에 쓸 수 있어요.</p>
      <form class="join-form" id="join-form" novalidate>
        <div class="field"><label for="j-name">이름</label><input id="j-name" name="name" autocomplete="name" value="${m ? esc(m.name) : ''}"></div>
        <div class="field"><label for="j-contact">휴대폰 번호 또는 이메일</label><input id="j-contact" name="contact" autocomplete="email"></div>
        <label class="agree"><input type="checkbox" name="agree" checked> 이용약관과 개인정보 수집·이용에 동의해요</label>
        <button type="submit" class="btn">가입하고 쿠폰 받기</button>
        <p class="hint">시안이라 아무거나 입력해도(비워 둬도) 가입돼요. 입력한 내용은 이 브라우저에만 저장되고 어디에도 보내지 않아요.</p>
      </form>`;
  }

  function tick() {
    const c = OA.coupons.valid();
    document.querySelectorAll('[data-coupon-left]').forEach(el => { el.textContent = c ? OA.couponLeft(c).label : '쿠폰 기간이 끝났어요'; });
  }
  window.tickCoupon = tick;
  window.syncShop = function () {
    const n = OA.cart.count(), badge = $('cart-count'), c = OA.coupons.valid();
    if (badge) { badge.textContent = n; badge.hidden = !n; }
    document.querySelectorAll('[data-join]').forEach(el => {
      if (!el.dataset.label) el.dataset.label = el.innerHTML;
      el.innerHTML = !c ? el.dataset.label
        : el.closest('.announce') ? `내 ${won(c.amount)} 쿠폰 · <span data-coupon-left></span>`
        : el.classList.contains('text-link') ? '내 쿠폰' : '내 쿠폰 보기';
    });
    document.dispatchEvent(new CustomEvent('shop:change'));
    tick();
  };
  const open = (dlg, render) => { render(); if (!dlg.open) dlg.showModal(); tick(); };
  window.openCart = () => open(cartDlg, renderCart);
  window.openJoin = () => open(joinDlg, renderJoin);

  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) { OA.cart.add(add.dataset.add); syncShop(); openCart(); return; }
    if (e.target.closest('[data-cart]')) { e.preventDefault(); openCart(); return; }
    if (e.target.closest('[data-join]')) { e.preventDefault(); if (cartDlg.open) cartDlg.close(); openJoin(); return; }
    const x = e.target.closest('[data-close]');
    if (x) x.closest('dialog').close();
  });
  [cartDlg, joinDlg].forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));
  cartDlg.addEventListener('click', e => {
    const qb = e.target.closest('[data-q]');
    if (qb) {
      const id = qb.closest('li').dataset.id, l = OA.cart.get().find(x => x.id === id);
      OA.cart.set(id, (l ? l.qty : 0) + +qb.dataset.q);
      renderCart(); syncShop();
      (cartDlg.querySelector(`li[data-id="${id}"] [data-q="${qb.dataset.q}"]`) || cartDlg.querySelector('[data-close]')).focus();
      return;
    }
    if (e.target.closest('[data-zip]')) { const f = $('zip-mini'); f.hidden = !f.hidden; if (!f.hidden) $('zip-in').focus(); }
  });
  cartDlg.addEventListener('input', e => e.target.setCustomValidity && e.target.setCustomValidity(''));
  cartDlg.addEventListener('submit', e => {
    e.preventDefault();
    const inp = $('zip-in'), v = inp.value.trim();
    if (!OA.regionOf(v)) { inp.setCustomValidity('우편번호 5자리를 확인해 주세요.'); inp.reportValidity(); return; }
    OA.prefs.setZip(v); renderCart();
  });
  joinDlg.addEventListener('submit', e => {
    e.preventDefault();
    OA.member.join({ name: e.target.elements.name.value, contact: e.target.elements.contact.value });
    renderJoin(); syncShop();
    joinDlg.querySelector('.btn').focus();
  });
  let hadCoupon = !!OA.coupons.valid();
  setInterval(() => { const has = !!OA.coupons.valid(); if (has !== hadCoupon) { hadCoupon = has; syncShop(); } else tick(); }, 1000);
  addEventListener('storage', () => syncShop());
  syncShop();
  if (location.hash === '#join') openJoin();
}
