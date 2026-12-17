/* =========================================================
   ㈜펜테크 리디자인 · 공통 스크립트
   - 상단 띠, 헤더, 모바일 메뉴, 푸터, 고정 버튼을 모든 페이지에 넣기
   - 스크롤 등장 효과, 숫자 올라가기, 탭, 영상·이미지 크게 보기
   ========================================================= */
(function () {
  const page = document.body.dataset.page || '';
  const menu = [
    ['about', 'about.html', '회사소개'],
    ['tech', 'tech.html', '기술·공법'],
    ['cases', 'cases.html', '시공사례'],
    ['contact', 'contact.html', '문의하기'],
  ];
  /* 상단 메뉴에 올리면 펼쳐지는 하위 메뉴 */
  const subs = {
    about: [['#overview', '개요'], ['#ceo', 'CEO 인사말'], ['#history', '연혁'], ['#vision', '비전'], ['#esg', 'ESG 경영'], ['#cert', '특허 · 인증']],
    tech: [['#roof', '루프가드'], ['#wall', '월터가드'], ['#floor', '펜터가드'], ['#road', '로드가드'], ['#poly', '폴리우레아'], ['#aireka', '에어레카']],
    cases: [['#feat', '대표 현장'], ['#all', '공법별 영상'], ['#chan', '옥상남TV']],
    contact: [['?type=build#ask', '시공 상담'], ['?type=quote#ask', '견적 문의'], ['?type=partner#ask', '협약 문의'], ['#faq', '자주 묻는 질문']],
  };
  const gnav = menu.map(([k, href, label]) => `<div class="gi"><a href="${href}"${k === page ? ' class="on" aria-current="page"' : ''}>${label}</a>
    <div class="sub"><ul>${subs[k].map(([h, t]) => `<li><a href="${href}${h}">${t}</a></li>`).join('')}</ul></div></div>`).join('');
  /* 모바일 메뉴 : 큰 메뉴 아래에 하위 메뉴를 작은 알약으로 */
  const mnav = menu.map(([k, href, label]) => `<div class="mg"><a class="mm${k === page ? ' on' : ''}" href="${href}">${label}</a><div class="ms">${subs[k].map(([h, t]) => `<a href="${href}${h}">${t}</a>`).join('')}</div></div>`).join('');
  const nav = menu.map(([k, href, label]) => `<a href="${href}"${k === page ? ' class="on" aria-current="page"' : ''}>${label}</a>`).join('');

  /* ---------- 상단 띠 · 헤더 ---------- */
  const top = document.getElementById('site-top');
  if (top) {
    top.outerHTML = `
    <a class="skip" href="#main">본문 바로가기</a>
    <div class="topbar${sessionStorage.getItem('p50-bar') === 'off' ? ' hide' : ''}" id="topbar">
      <div class="wrap"><b>에어레카 프로젝트 50</b><span>2027년 재도장 계획 단지 50곳, 에어레카 1차 서비스 무료</span>
        <a href="contact.html?type=p50">신청 문의 →</a></div>
      <button class="x" type="button" aria-label="띠 닫기">×</button>
    </div>
    <header class="hd" id="hd"><div class="wrap">
      <a class="logo" href="index.html" aria-label="㈜펜테크 홈"><img src="img/logo.webp" alt="㈜펜테크 Paint Technology"></a>
      <nav class="gnb" aria-label="주 메뉴">${gnav}</nav>
      <div class="call"><div class="lang" role="group" aria-label="언어"><a class="on" href="#" aria-current="true" lang="ko">KOR</a><i aria-hidden="true">|</i><button type="button" class="en" lang="en" aria-describedby="enTip">ENG</button><span class="tip" id="enTip" role="status">영문 페이지는 준비 중입니다.</span></div>
        <button class="burger" type="button" aria-label="메뉴 열기" aria-expanded="false"><span></span></button></div>
    </div></header>
    <nav class="mnav" aria-label="모바일 메뉴">${mnav}<a class="btn" href="tel:1599-7041">전화 1599-7041</a></nav>`;
  }

  /* ---------- 푸터 · 고정 버튼 · 모달 ---------- */
  const foot = document.getElementById('site-foot');
  if (foot) {
    foot.outerHTML = `
    <footer class="ft"><div class="wrap">
      <a class="logo" href="index.html"><img src="img/logo.webp" alt="㈜펜테크 Paint Technology"></a>
      <div class="fi">
        <dl><dt>본사 · 기업부설연구소</dt><dd>인천광역시 서해구 보도진로73번길 10</dd>
          <dt>제2공장</dt><dd>인천광역시 서해구 백범로810번길 27-1</dd>
          <dt>고객문의</dt><dd><a href="tel:1599-7041">1599-7041</a></dd></dl>
        <p class="cp">Copyright ㈜펜테크. All rights reserved. <span>· 수업 과제용 리디자인 시안 (내용 출처: pentech.kr)</span></p>
      </div>
      <div class="sns">
        <a href="https://www.youtube.com/@roofmanTV" target="_blank" rel="noopener"><svg viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="5" fill="currentColor"/><path d="M11 5.5v9l8-4.5z" fill="#0a0b22"/></svg>옥상남 TV</a>
        <a href="https://blog.naver.com/p5727804" target="_blank" rel="noopener"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M1 1h6.2l5.6 8.1V1H19v18h-6.2L7.2 10.9V19H1z" fill="currentColor"/></svg>네이버 블로그</a>
      </div>
    </div></footer>
    <div class="fab"><button class="up" type="button" aria-label="맨 위로">↑</button></div>
    <div class="modal" id="modal" role="dialog" aria-modal="true" aria-label="크게 보기"><button class="close" type="button" aria-label="닫기">×</button><div class="box"></div></div>`;
  }

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* 상단 띠 닫기 */
  $('#topbar .x')?.addEventListener('click', () => { $('#topbar').classList.add('hide'); sessionStorage.setItem('p50-bar', 'off'); });

  /* 모바일 메뉴 */
  const lang = $('.hd .lang');
  lang?.querySelector('a.on').addEventListener('click', e => e.preventDefault());
  lang?.querySelector('.en').addEventListener('click', () => { lang.classList.add('tip-on'); clearTimeout(lang._t); lang._t = setTimeout(() => lang.classList.remove('tip-on'), 2200); });
  const burger = $('.burger');
  burger?.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  });
  $$('.mnav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));

  /* 헤더 그림자 · 맨 위로 버튼 */
  const hd = $('#hd'), up = $('.fab .up'), ask = $('.fab .ask');
  const onScroll = () => {
    hd?.classList.toggle('on', scrollY > 10);
    up?.classList.toggle('show', scrollY > 700);
    ask?.classList.toggle('show', scrollY > 600);
  };
  let tick = false;
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { onScroll(); tick = false; }); } }, { passive: true }); onScroll();
  up?.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- 스크롤 등장 효과 ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  window.PT = window.PT || {};
  /* 사진은 처음에 거의 다 가려져 있어서(크롬은 가려진 부분을 안 보이는 것으로 셈) 한 줄만 보여도 등장 */
  const ioi = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); ioi.unobserve(e.target); }
  }), { threshold: 0, rootMargin: '0px 0px -60px 0px' });
  PT.reveal = (root = document) => { $$('.rv', root).forEach(el => io.observe(el)); $$('.rv-img', root).forEach(el => ioi.observe(el)); };

  /* ---------- 숫자 올라가기 ---------- */
  const countIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length;
    const start = parseFloat(el.dataset.from || 0), dur = 1600, t0 = performance.now();
    const step = t => {
      const p = Math.min(1, (t - t0) / dur), v = start + (end - start) * (1 - Math.pow(1 - p, 4));
      el.textContent = v.toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step); countIO.unobserve(el);
  }), { threshold: .6 });
  PT.count = (root = document) => $$('[data-count]', root).forEach(el => countIO.observe(el));

  /* ---------- 글자 탭 : 지금 보고 있는 구역 표시 ---------- */
  $$('.ptabs[data-spy-nav]').forEach(nav => {
    const links = $$('a[href^="#"]', nav), secs = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const row = nav.querySelector('.wrap') || nav;
    let tops = [], busy = false;
    const measure = () => (tops = secs.map(s => s.getBoundingClientRect().top + scrollY));
    const spy = () => {
      busy = false;
      const y = scrollY + innerHeight * .35; let i = 0;
      tops.forEach((t, j) => { if (t <= y) i = j; });
      links.forEach((a, j) => {
        const on = j === i;
        /* 페이지는 그대로 두고 탭 줄만 옆으로 (모바일) */
        if (on && !a.classList.contains('on') && row.scrollWidth > row.clientWidth) row.scrollTo({ left: a.offsetLeft - row.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
        a.classList.toggle('on', on);
      });
    };
    if (secs.length) {
      measure(); spy();
      addEventListener('scroll', () => { if (!busy) { busy = true; requestAnimationFrame(spy); } }, { passive: true });
      addEventListener('resize', () => { measure(); spy(); });
      addEventListener('load', () => { measure(); spy(); });
      setTimeout(measure, 1500);
      new ResizeObserver(() => measure()).observe(document.body);
      /* 탭을 누르면 구역 제목이 탭 바로 아래(70px)에 오게 */
      const goTo = (sec, how) => {
        const head = sec.querySelector('.eb, .tt, h2') || sec;
        let y = 0; for (let el = head; el; el = el.offsetParent) y += el.offsetTop; /* 등장 효과로 움직인 거리는 빼고 */
        y = y - nav.getBoundingClientRect().height - parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hd')) - 70;
        scrollTo({ top: Math.max(0, y), behavior: how });
      };
      links.forEach((a, j) => a.addEventListener('click', e => {
        const sec = secs[j]; if (!sec) return;
        e.preventDefault(); goTo(sec, 'smooth');
        history.replaceState(null, '', a.getAttribute('href'));
      }));
      /* 상단 하위 메뉴(about.html#ceo 등)로 들어오거나 같은 페이지에서 고르면 탭을 누른 것과 같은 자리로 */
      const byHash = how => { const sec = secs.find(s => '#' + s.id === location.hash); if (sec) goTo(sec, how); };
      if (location.hash) { history.scrollRestoration = 'manual'; addEventListener('load', () => setTimeout(() => byHash('instant'), 30)); }
      addEventListener('hashchange', () => byHash('smooth'));
    }
  });

  /* ---------- 탭 (data-tabs) ---------- */
  PT.tabs = (root = document) => $$('[data-tabs]', root).forEach(box => {
    const btns = $$('[data-tab]', box), panels = $$('[data-panel]', box);
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => { x.classList.toggle('on', x === b); x.setAttribute(x.getAttribute('role') === 'tab' ? 'aria-selected' : 'aria-pressed', x === b); });
      panels.forEach(p => {
        const show = p.dataset.panel === b.dataset.tab;
        p.hidden = !show;
        if (show) { $$('.rv, .rv-img', p).forEach(el => el.classList.add('in')); }
      });
    }));
  });

  /* ---------- 영상 · 이미지 크게 보기 ---------- */
  const modal = $('#modal'), box = modal && $('.box', modal);
  const close = () => { modal.classList.remove('open'); setTimeout(() => (box.innerHTML = ''), 300); document.body.style.overflow = ''; };
  PT.play = (id, title = '') => {
    box.innerHTML = `<div class="frame"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="${title}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>
      <div class="cap"><span>${title}</span><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">유튜브에서 보기 ↗</a></div>`;
    modal.classList.add('open'); document.body.style.overflow = 'hidden'; $('.close', modal).focus();
  };
  PT.zoom = (src, alt) => {
    box.innerHTML = `<img class="big" src="${src}" alt="${alt}"><div class="cap"><span>${alt}</span></div>`;
    modal.classList.add('open'); document.body.style.overflow = 'hidden';
  };
  if (modal) {
    $('.close', modal).addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
  }
  document.addEventListener('click', e => {
    const v = e.target.closest('[data-yt]');
    if (v) { e.preventDefault(); PT.play(v.dataset.yt, v.dataset.title || ''); return; }
    const z = e.target.closest('[data-zoom]');
    if (z) { e.preventDefault(); PT.zoom(z.dataset.zoom, z.dataset.title || ''); }
  });

  /* 영상 카드 HTML (videos.js 의 데이터 사용) */
  PT.vcard = (v, tagLabel) => `<button class="vcard" type="button" data-yt="${v.id}" data-title="${v.title}">
      <span class="th"><img src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy"></span>
      <span class="tag">${tagLabel || v.tagLabel}</span><h3>${v.title}</h3></button>`;

  document.addEventListener('DOMContentLoaded', () => {
    const ph = $('.phead .wrap'), lb = $('.phead .lbl');
    if (ph && lb) ph.insertAdjacentHTML('beforeend', `<p class="crumb" aria-label="현재 위치"><a href="index.html">Home</a><i>|</i><b>${lb.textContent}</b></p>`);
    PT.tabs();
    /* 주소 끝에 ?all 을 붙이면 효과 없이 전부 보여줌 (화면 캡처용) */
    if (/[?&]all\b/.test(location.search)) { document.documentElement.classList.add('shot'); $$('.rv, .rv-img').forEach(el => el.classList.add('in')); $$('[data-count]').forEach(el => (el.textContent = el.dataset.count)); }
    else { PT.reveal(); PT.count(); }
  });
})();
