/* CYAN — 공통 스크립트 (등장 효과 · 장바구니 · 공용 도구) */
(function () {
  'use strict';

  var CYAN = window.CYAN = window.CYAN || {};
  var data = CYAN.data || {};
  var site = data.site || {};

  /* 공용 도구 ----------------------------------------------------- */
  var util = CYAN.util = {};

  util.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  util.won = function (n) {
    return Number(n || 0).toLocaleString('ko-KR') + '원';
  };

  util.pad = function (n) { return (n < 10 ? '0' : '') + n; };

  /* Date ↔ 'YYYY-MM-DD' (현지 시간 기준) */
  util.iso = function (d) {
    return d.getFullYear() + '-' + util.pad(d.getMonth() + 1) + '-' + util.pad(d.getDate());
  };
  util.parse = function (s) {
    var p = String(s).split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]);
  };
  util.today = function () {
    var d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  };
  util.addDays = function (d, n) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  };

  var WEEK = ['일', '월', '화', '수', '목', '금', '토'];
  util.week = WEEK;

  /* '2026. 11. 07 (토)' */
  util.dateLabel = function (d, withDay) {
    if (typeof d === 'string') d = util.parse(d);
    var s = d.getFullYear() + '. ' + util.pad(d.getMonth() + 1) + '. ' + util.pad(d.getDate());
    return withDay === false ? s : s + ' (' + WEEK[d.getDay()] + ')';
  };

  /* '2026. 10. 10 — 11. 29' */
  util.rangeLabel = function (a, b) {
    var s = util.parse(a), e = util.parse(b);
    var left = s.getFullYear() + '. ' + util.pad(s.getMonth() + 1) + '. ' + util.pad(s.getDate());
    var right = (e.getFullYear() !== s.getFullYear() ? e.getFullYear() + '. ' : '') +
      util.pad(e.getMonth() + 1) + '. ' + util.pad(e.getDate());
    return left + ' — ' + right;
  };

  /* 전시 상태: 'now' | 'next' | 'past' */
  util.showState = function (ex) {
    if (ex.permanent) return 'now';
    var t = util.iso(util.today());
    if (ex.start && ex.start > t) return 'next';
    if (ex.end && ex.end < t) return 'past';
    return 'now';
  };

  /* 전시 날짜 글: 상설 · 'when' · 기간 */
  util.showWhen = function (ex) {
    if (ex.permanent) return '상설 전시';
    if (ex.when) return ex.when;
    return ex.end ? util.rangeLabel(ex.start, ex.end) : util.dateLabel(ex.start, false) + ' —';
  };

  /* 사진 (data.js 에 사진 경로가 있을 때만 보여줌) */
  util.frame = function (src, alt, mod) {
    if (!src) return '';
    return '<div class="frame' + (mod ? ' frame--' + mod : '') + '">' +
      '<img src="' + util.esc(src) + '" alt="' + util.esc(alt || '') + '" loading="lazy">' +
      '</div>';
  };

  /* 예약 · 주문 신청 보내기
     site.formEndpoint 가 있으면 그 주소로 전송, 없으면 메일 앱을 엽니다.
     반환값: Promise<'sent' | 'mail'> */
  util.submit = function (subject, fields) {
    var lines = Object.keys(fields).map(function (k) { return k + ': ' + fields[k]; });

    if (site.formEndpoint) {
      var body = { _subject: subject };
      Object.keys(fields).forEach(function (k) { body[k] = fields[k]; });
      return fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(body)
      }).then(function (res) {
        if (!res.ok) throw new Error('전송 실패 (' + res.status + ')');
        return 'sent';
      });
    }

    var href = 'mailto:' + encodeURIComponent(site.email || '') +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(lines.join('\n') + '\n');
    window.location.href = href;
    return Promise.resolve('mail');
  };

  /* 폼 값 확인: 비어 있는 필수 항목에 표시하고 첫 칸으로 이동 */
  util.validate = function (form) {
    var bad = null;
    Array.prototype.forEach.call(form.querySelectorAll('[required]'), function (el) {
      var ok = el.type === 'checkbox' ? el.checked : el.value.trim() !== '' && el.checkValidity();
      el.closest('.field') && el.closest('.field').classList.toggle('is-bad', !ok);
      if (!ok && !bad) bad = el;
    });
    if (bad) bad.focus();
    return !bad;
  };

  /* 숫자 입력 (− n +) */
  util.stepper = function (root, min, max, onChange) {
    var out = root.querySelector('output');
    var dec = root.querySelector('[data-step="-1"]');
    var inc = root.querySelector('[data-step="1"]');
    var api = {
      value: Math.max(min, +out.textContent || min),
      set: function (v, lo, hi, silent) {
        if (lo != null) min = lo;
        if (hi != null) max = hi;
        api.value = Math.min(max, Math.max(min, v));
        out.textContent = api.value;
        dec.disabled = api.value <= min;
        inc.disabled = api.value >= max;
        if (onChange && !silent) onChange(api.value);
      }
    };
    dec.addEventListener('click', function () { api.set(api.value - 1); });
    inc.addEventListener('click', function () { api.set(api.value + 1); });
    api.set(api.value, null, null, true);
    return api;
  };

  /* 대화상자 (<dialog>) — 닫기 버튼 · 바깥 클릭 */
  util.dialog = function (el) {
    el.addEventListener('click', function (e) {
      if (e.target === el || e.target.closest('[data-close]')) el.close();
    });
    el.addEventListener('close', function () { document.body.style.overflow = ''; });
    return {
      open: function () {
        if (typeof el.showModal === 'function') el.showModal(); else el.setAttribute('open', '');
        document.body.style.overflow = 'hidden';
      },
      close: function () { el.close(); }
    };
  };

  /* 사진 목록 + 누르면 크게 (← → 로 넘기기) — 북스테이 · 갤러리 공용
     photos: [{ src, thumb, wide, alt, floor }] · list: 목록을 넣을 곳 · modal: 크게 보기 <dialog class="modal--photo">
     floor 가 두 가지 이상이면 그 이름마다 제목을 붙여 묶습니다. */
  util.photoGallery = function (photos, list, modal) {
    if (!list || !modal || !photos.length) return;
    var groups = [];
    photos.forEach(function (p) { if (groups.indexOf(p.floor || '') < 0) groups.push(p.floor || ''); });
    var tile = function (p) {
      return '<li><button type="button" data-i="' + photos.indexOf(p) + '" aria-label="크게 보기: ' + util.esc(p.alt) + '">' +
        '<img src="' + util.esc(p.thumb || p.src) + '" alt="' + util.esc(p.alt) + '" width="760" height="' + (p.wide ? 507 : 1140) + '" loading="lazy">' +
        '</button></li>';
    };
    list.innerHTML = groups.map(function (g) {
      var mine = photos.filter(function (p) { return (p.floor || '') === g; });
      return (groups.length > 1 && g ? '<h3 class="photo-floor">' + util.esc(g) + '</h3>' : '') +
        '<ul class="photo-grid">' + mine.map(tile).join('') + '</ul>';
    }).join('');

    var q = function (s) { return modal.querySelector(s); };
    var big = q('.photo-big img'), cap = q('.photo-cap'), count = q('.photo-count');
    var box = util.dialog(modal), at = 0;
    /* 창 너비를 사진에 맞춤: 화면 높이에 맞춰 줄어든 사진 너비 + 좌우 여백 (넓이는 CSS max-width 가 막아요) */
    var fit = function () {
      if (!big.naturalWidth) return;
      var k = Math.min(1, (window.innerHeight - 150) / big.naturalHeight);
      modal.style.width = Math.round(big.naturalWidth * k + 28) + 'px';
    };
    big.addEventListener('load', fit);
    window.addEventListener('resize', fit);
    var show = function (i) {
      at = (i + photos.length) % photos.length;
      var p = photos[at];
      big.src = p.src; big.alt = p.alt;
      cap.textContent = p.alt;
      count.textContent = (at + 1) + ' / ' + photos.length;
    };
    list.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-i]');
      if (!b) return;
      show(+b.getAttribute('data-i'));
      box.open();
    });
    q('.photo-prev').addEventListener('click', function () { show(at - 1); });
    q('.photo-next').addEventListener('click', function () { show(at + 1); });
    modal.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(at - 1);
      if (e.key === 'ArrowRight') show(at + 1);
    });
  };

  /* 바깥 링크 카드 (예약 사이트 · 네이버 쇼핑 …): url 이 비어 있으면 '곧 열려요' */
  util.linkCards = function (links) {
    return (links || []).map(function (l) {
      if (!l.url) {
        return '<li><span class="booking-link is-soon"><span class="booking-name">' + util.esc(l.name) + '</span>' +
          '<span class="booking-note">곧 열려요</span></span></li>';
      }
      return '<li><a class="booking-link" href="' + util.esc(l.url) + '" target="_blank" rel="noopener">' +
        '<span class="booking-name">' + util.esc(l.name) + ' <span aria-hidden="true">↗</span></span>' +
        (l.note ? '<span class="booking-note">' + util.esc(l.note) + '</span>' : '') +
      '</a></li>';
    }).join('');
  };

  /* 장바구니 (브라우저에 저장) ----------------------------------- */
  var CART_KEY = 'cyan-cart';
  var cart = CYAN.cart = {
    read: function () {
      try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return []; }
    },
    write: function (items) {
      try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (e) { /* 저장 불가 */ }
      cart.badge();
    },
    count: function () {
      return cart.read().reduce(function (n, it) { return n + it.qty; }, 0);
    },
    badge: function () {
      var n = cart.count();
      document.querySelectorAll('[data-cart-count]').forEach(function (el) {
        el.textContent = n;
        el.hidden = n === 0;
      });
    }
  };

  /* 스크롤 등장 --------------------------------------------------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.04 }) : null;

  /* 새로 그려진 요소에도 쓸 수 있도록 공개 */
  util.reveal = function (root) {
    var items = (root || document).querySelectorAll('.reveal:not(.is-in)');
    items.forEach(function (el, i) {
      if (!io) { el.classList.add('is-in'); return; }
      el.style.transitionDelay = (Math.min(i % 4, 3) * 90) + 'ms';
      io.observe(el);
    });
  };

  /* 공통 정보 채우기 (data-site="email" 등) ---------------------- */
  document.querySelectorAll('[data-site]').forEach(function (el) {
    var key = el.getAttribute('data-site');
    var v = site[key];
    if (!v) {
      /* 비워둔 항목(예: 전화)은 그 줄을 숨김 */
      var row = el.closest('[data-optional]');
      if (row) row.hidden = true;
      return;
    }
    if (key === 'email') { el.textContent = v; el.href = 'mailto:' + v; }
    else if (key === 'phone') { el.textContent = v; el.href = 'tel:' + v.replace(/[^0-9+]/g, ''); }
    else if (key === 'instagram') { el.textContent = '@' + v + ' ↗'; el.href = 'https://instagram.com/' + v; }
    else if (key === 'mapUrl') { el.href = v; }
    else el.textContent = v;
  });

  /* 푸터 연도 ----------------------------------------------------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  cart.badge();
  window.addEventListener('storage', function (e) { if (e.key === CART_KEY) cart.badge(); });

  /* 페이지 스크립트가 그린 뒤에도 한 번 더 */
  document.addEventListener('DOMContentLoaded', function () { util.reveal(); });
  util.reveal();
})();
