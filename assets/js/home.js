/* CYAN — 홈: 귤 → 귤껍질 작가 (data.js 에서 자동) */
(function () {
  'use strict';

  var C = window.CYAN, u = C.util, d = C.data;
  var $ = function (id) { return document.getElementById(id); };

  /* 귤 → 귤껍질 작가 (브런치 · 쓴 글 · 뉴스레터) ------------------- */
  var site = d.site || {};
  var letters = u.dialog($('lettersModal'));
  var openLetters = function (e) { if (e) e.preventDefault(); letters.open(); };
  var each = function (sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); };
  each('.map a[href="#letters"]', function (a) {     // 귤 그림과 '귤껍질 작가' 이름표 (넓은 지도 · 휴대폰 지도)
    a.addEventListener('click', openLetters);
    a.addEventListener('keydown', function (e) { if (e.key === ' ') openLetters(e); });
  });
  if (location.hash === '#letters') openLetters();

  /* 브런치: 브런치북 버튼 (+ 프로필 주소가 있으면 프로필 버튼) */
  var books = site.brunchBooks || [];
  var btns = books.map(function (b) {
    return '<a class="lt-brunch" href="' + u.esc(b.url) + '" target="_blank" rel="noopener">『' + u.esc(b.title) + '』 ↗</a>';
  });
  if (site.brunch) btns.push('<a class="lt-brunch" href="' + u.esc(site.brunch) + '" target="_blank" rel="noopener">브런치 프로필 ↗</a>');
  $('ltBrunch').innerHTML = btns.length ? '<div class="lt-books">' + btns.join('') + '</div>' : '<p class="lt-empty">브런치 주소를 준비하고 있어요.</p>';

  /* 내가 쓴 글: 적어 둔 글이 있을 때만 보임 */
  var ws = d.writings || [];
  $('ltWritings').hidden = !ws.length;
  $('ltList').innerHTML = ws.slice(0, 8).map(function (w) {
    var title = '<span class="lt-title">' + u.esc(w.title) + '</span>';
    return '<li>' + (w.url ? '<a href="' + u.esc(w.url) + '" target="_blank" rel="noopener">' + title + ' <span aria-hidden="true">↗</span></a>' : title) +
      (w.summary ? '<p class="lt-sum">' + u.esc(w.summary) + '</p>' : '') +
      (w.date ? '<p class="lt-date">' + u.dateLabel(w.date, false) + '</p>' : '') + '</li>';
  }).join('');

  var nl = $('nlForm');
  nl.addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = $('nlMsg');
    msg.textContent = '';
    if (!u.validate(nl)) { msg.textContent = '이메일 주소를 확인해 주세요.'; return; }
    var email = $('nlEmail').value.trim();
    if (site.newsletterUrl) {           // 스티비 · 메일리 등 구독 페이지로
      window.open(site.newsletterUrl, '_blank', 'noopener');
      return;
    }
    $('nlSubmit').disabled = true;
    u.submit('[뉴스레터 구독] ' + email, { '구분': '시안 뉴스레터 구독', '이메일': email }).then(function (how) {
      nl.innerHTML = '<p class="guest-thanks">고맙습니다! ' + (how === 'mail' ? '메일 앱에 신청이 채워졌어요. 보내 주시면 ' : '') + '다음 편지부터 보내드릴게요.</p>';
    }).catch(function () {
      msg.textContent = '보내지 못했어요. 잠시 후 다시 해 주세요.';
      $('nlSubmit').disabled = false;
    });
  });

  /* 낮 · 해질녘 · 밤, 그리고 계절 ------------------------------ */
  /* 보는 사람의 시계로 정해집니다. 미리 보기: index.html?time=night&season=spring */
  var scenes = document.querySelectorAll('.map');   // 넓은 화면용 · 휴대폰용 지도
  var q = new URLSearchParams(location.search);
  var seasonOf = function (now) {
    var m = now.getMonth() + 1;
    return q.get('season') || (m >= 3 && m <= 5 ? 'spring' : m >= 6 && m <= 8 ? 'summer' : m >= 9 && m <= 11 ? 'autumn' : 'winter');
  };
  if (scenes.length) {
    var SUNSET = { spring: 18.5, summer: 19.5, autumn: 17.5, winter: 17 };   // 해 지는 시각 (대략)
    var SUNRISE = { spring: 6, summer: 5.5, autumn: 6.5, winter: 7.5 };
    var arts = document.querySelectorAll('.map .art');
    var lights = document.querySelectorAll('.map .lights');

    var mood = function () {
      var now = new Date(), h = now.getHours() + now.getMinutes() / 60;
      var season = seasonOf(now);
      var set = SUNSET[season] || 18, rise = SUNRISE[season] || 6.5;
      var time = q.get('time') ||
        (h >= set - 1 && h < set + 0.5 ? 'dusk' : (h >= set + 0.5 || h < rise) ? 'night' : 'day');
      Array.prototype.forEach.call(scenes, function (sc) { sc.setAttribute('data-time', time); sc.setAttribute('data-season', season); });
      document.body.setAttribute('data-time', time);   // 지도와 이어진 페이지 바탕도 같이 (해질녘 · 밤)
      var f = time === 'day' ? 'url(#pastel)' : 'url(#pastel-' + time + ')';
      Array.prototype.forEach.call(arts, function (g) {
        if (!g.closest('a[href="#letters"]')) g.setAttribute('filter', f);   // 귤은 밤에도 등불처럼 밝게
      });
      Array.prototype.forEach.call(lights, function (g) { g.setAttribute('filter', time === 'day' ? 'url(#pastel)' : 'url(#glow)'); });
    };
    mood();
    setInterval(mood, 5 * 60 * 1000);   // 열어 둔 채로 해가 지면 바뀜
  }

  /* 이번 주 시안의 문장 — 한 주(월요일)마다 data.js 의 weekly.lines 에서 한 문장씩 돌아가며,
     계절 인사(weekly.greetings)는 보는 날의 계절에 맞춰 자동으로 바뀝니다. */
  var wk = d.weekly || {}, lines = wk.lines || [];
  if ($('weeklyLine') && lines.length) {
    var now = new Date();
    var monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (now.getDay() + 6) % 7);
    var week = Math.round((Date.UTC(monday.getFullYear(), monday.getMonth(), monday.getDate()) - Date.UTC(2026, 0, 5)) / 6048e5);
    var pick = q.get('week') != null ? +q.get('week') : week;
    $('weeklyLine').textContent = lines[((pick % lines.length) + lines.length) % lines.length];
    var greet = (wk.greetings || {})[seasonOf(now)];
    if (greet) $('weeklyGreet').textContent = greet; else $('weeklyGreet').hidden = true;
  } else if ($('weeklyLine')) {
    $('weeklyLine').closest('.weekly').hidden = true;
  }
  /* 그림 속 이름표: 글자 폭에 맞춰 둥근 바탕을 다시 재고, 글자가 가운데 오게 */
  var fitTags = function () {
    Array.prototype.forEach.call(document.querySelectorAll('.map .tag'), function (g) {
      var t = g.querySelector('text'), r = g.querySelector('rect');
      if (!t || !r) return;
      var len = t.getComputedTextLength();
      if (!len) return;                       // 숨겨진 지도(넓은/휴대폰 중 안 보이는 쪽)는 그대로
      var fs = parseFloat(getComputedStyle(t).fontSize) || 22;
      var w = len + fs * 1.3, h = fs * 1.55;
      var cx = +t.getAttribute('x'), cy = +t.getAttribute('y');
      r.setAttribute('x', (cx - w / 2).toFixed(1)); r.setAttribute('width', w.toFixed(1));
      var lift = fs * 0.09;   // 하이멜로디는 글자가 살짝 위에 앉아서 바탕을 그만큼 올림
      r.setAttribute('y', (cy - h / 2 - lift).toFixed(1)); r.setAttribute('height', h.toFixed(1));
      r.setAttribute('rx', (h / 2).toFixed(1));
    });
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTags);
  fitTags();
  var fitTimer;
  window.addEventListener('resize', function () { clearTimeout(fitTimer); fitTimer = setTimeout(fitTags, 150); });
  /* 자동차(오시는 길) → '시안 가는 길' (data.js 의 site.driveIntro 로 켜고 끔) */
  if ((d.site || {}).driveIntro) {
    each('.car-link', function (a) {
      a.setAttribute('href', 'drive.html');
      if (a.hasAttribute('aria-label')) a.setAttribute('aria-label', '오시는 길 — 차를 타고 호두마을 시안까지 가 보기');
    });
  } else {
    each('.map-bubble', function (b) { b.hidden = true; });   // 드라이브를 끄면 말풍선도 숨김
  }

  /* 그림과 이름표는 따로 그려져 있어서(이름표가 맨 위 층), 한쪽에 마우스를 올리면 둘이 같이 반응하게 */
  each('.map a[data-place]', function (a) {
    var mates = a.ownerSVGElement.querySelectorAll('a[data-place="' + a.getAttribute('data-place') + '"]');
    var set = function (on) { Array.prototype.forEach.call(mates, function (m) { m.classList.toggle('is-hot', on); }); };
    a.addEventListener('mouseenter', function () { set(true); });
    a.addEventListener('mouseleave', function () { set(false); });
  });
})();
