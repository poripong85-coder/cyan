/* CYAN — 시안북스테이: 독채 소개 · 예약 링크 · 머무는 법 (data.js 에서 자동) */
(function () {
  'use strict';

  var C = window.CYAN, u = C.util, S = C.data.stay;
  var $ = function (id) { return document.getElementById(id); };

  /* 독채 소개 ------------------------------------------------------ */
  $('stayRooms').innerHTML = S.rooms.map(function (r) {
    return '<article class="room reveal">' +
      '<div class="room-visual">' + u.frame(r.image, r.name, 'wide') + '</div>' +
      '<div class="room-body">' +
        '<h3 class="room-name">' + u.esc(r.name) + '</h3>' +
        '<p class="room-text">' + u.esc(r.summary) + '</p>' +
        '<ul class="dots">' + (r.features || []).map(function (f) { return '<li>' + u.esc(f) + '</li>'; }).join('') + '</ul>' +
      '</div>' +
    '</article>';
  }).join('');

  /* 예약 링크 (네이버 예약 · 에어비앤비 · 스테이폴리오 …) ---------- */
  $('stayLinks').innerHTML = (S.bookingLinks || []).map(function (l) {
    if (!l.url) {
      return '<li><span class="booking-link is-soon"><span class="booking-name">' + u.esc(l.name) + '</span>' +
        '<span class="booking-note">곧 열려요</span></span></li>';
    }
    return '<li><a class="booking-link" href="' + u.esc(l.url) + '" target="_blank" rel="noopener">' +
      '<span class="booking-name">' + u.esc(l.name) + ' <span aria-hidden="true">↗</span></span>' +
      (l.note ? '<span class="booking-note">' + u.esc(l.note) + '</span>' : '') +
    '</a></li>';
  }).join('');

  /* 공간 안내: 시간 · 위치 · 구비된 것 · 이용 규칙 ------------------ */
  $('stayTimes').textContent = '체크인 ' + S.checkIn + ' · 체크아웃 ' + S.checkOut;
  var li = function (t) { return '<li>' + u.esc(t) + '</li>'; };
  $('stayPlace').textContent = S.place || '';
  $('stayShared').textContent = S.shared || '';
  $('stayHave').innerHTML = (S.amenities || []).map(li).join('');
  $('stayHaveRow').hidden = !(S.amenities || []).length && !S.shared;
  $('stayRules').innerHTML = (S.rules || []).map(li).join('');
  $('stayRulesRow').hidden = !(S.rules || []).length;

  /* 집 안 둘러보기: 사진 목록 → 누르면 크게 (← → 로 넘기기) ------- */
  var photos = S.photos || [];
  $('inside').hidden = !photos.length;
  var floors = [];
  photos.forEach(function (p) { if (floors.indexOf(p.floor || '') < 0) floors.push(p.floor || ''); });
  var tile = function (p) {
    var i = photos.indexOf(p);
    return '<li><button type="button" data-i="' + i + '" aria-label="크게 보기: ' + u.esc(p.alt) + '">' +
      '<img src="' + u.esc(p.thumb || p.src) + '" alt="' + u.esc(p.alt) + '" width="760" height="' + (p.wide ? 507 : 1140) + '" loading="lazy">' +
      '</button></li>';
  };
  $('stayPhotos').innerHTML = floors.map(function (f) {
    var mine = photos.filter(function (p) { return (p.floor || '') === f; });
    return (floors.length > 1 && f ? '<h3 class="photo-floor">' + u.esc(f) + '</h3>' : '') +
      '<ul class="photo-grid">' + mine.map(tile).join('') + '</ul>';
  }).join('');
  var box = u.dialog($('photoModal')), at = 0;
  var show = function (i) {
    at = (i + photos.length) % photos.length;
    var p = photos[at];
    $('photoBig').src = p.src; $('photoBig').alt = p.alt;
    $('photoCap').textContent = p.alt;
    $('photoCount').textContent = (at + 1) + ' / ' + photos.length;
  };
  $('stayPhotos').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-i]');
    if (!b) return;
    show(+b.getAttribute('data-i'));
    box.open();
  });
  $('photoPrev').addEventListener('click', function () { show(at - 1); });
  $('photoNext').addEventListener('click', function () { show(at + 1); });
  $('photoModal').addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
})();
