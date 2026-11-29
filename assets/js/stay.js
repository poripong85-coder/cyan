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
        '<p class="tile-no">' + u.esc(r.en) + '</p>' +
        '<h3 class="room-name">' + u.esc(r.name) + '</h3>' +
        '<p class="room-text">' + u.esc(r.summary) + '</p>' +
        '<ul class="dots">' + (r.features || []).map(function (f) { return '<li>' + u.esc(f) + '</li>'; }).join('') + '</ul>' +
        '<div class="show-actions"><a class="btn" href="#book">예약하기</a></div>' +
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

  /* 머무는 법 ------------------------------------------------------ */
  $('stayTimes').textContent = '체크인 ' + S.checkIn + ' · 체크아웃 ' + S.checkOut;
  $('stayIncluded').innerHTML = (S.included || []).map(function (t) { return '<li>' + u.esc(t) + '</li>'; }).join('');
})();
