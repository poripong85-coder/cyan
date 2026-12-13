/* CYAN — 시안 공방: 수업 소개 · 예약은 편하신 시간에 개별 문의 */
(function () {
  'use strict';

  var C = window.CYAN, u = C.util, W = C.data.workshop;
  var $ = function (id) { return document.getElementById(id); };

  /* 계절 모양 (data.js 에 seasons 를 적었을 때만): 지금 계절부터 차례로 */
  var SEASON_KO = { spring: '봄', summer: '여름', autumn: '가을', winter: '겨울' };
  var mNow = new Date().getMonth() + 1;
  var seasonNow = mNow >= 3 && mNow <= 5 ? 'spring' : mNow >= 6 && mNow <= 8 ? 'summer' : mNow >= 9 && mNow <= 11 ? 'autumn' : 'winter';
  var ORDER = ['spring', 'summer', 'autumn', 'winter'];
  var seasonRow = function (c) {
    if (!c.seasons) return '';
    var i = ORDER.indexOf(seasonNow);
    var l = ORDER.slice(i).concat(ORDER.slice(0, i)).filter(function (k) { return c.seasons[k]; });
    if (!l.length) return '';
    return '<div><dt>계절 모양</dt><dd>' + l.map(function (k) {
      return (k === seasonNow ? '<span class="now-chip">지금</span> ' : '') + SEASON_KO[k] + ' — ' + u.esc(c.seasons[k]);
    }).join('<br>') + '</dd></div>';
  };

  /* 수업 소개 ------------------------------------------------------ */
  $('wsClasses').innerHTML = W.classes.map(function (c) {
    return '<article class="room reveal">' +
      '<div class="room-visual">' + (c.photos && c.photos.length
        ? '<div class="class-photos" id="wsPhotos-' + u.esc(c.id) + '"></div>'
        : u.frame(c.image, c.name, 'wide')) + '</div>' +
      '<div class="room-body">' +
        '<p class="tile-no">' + u.esc(c.en) + '</p>' +
        '<h3 class="room-name">' + u.esc(c.name) + '</h3>' +
        '<p class="room-text">' + u.esc(c.summary) + '</p>' +
        '<dl class="room-meta">' +
          (c.duration ? '<div><dt>소요 시간</dt><dd>' + u.esc(c.duration) + '</dd></div>' : '') +
          '<div><dt>예약</dt><dd>편하신 시간에 · 개별 문의</dd></div>' +
          seasonRow(c) +
        '</dl>' +
        '<div class="show-actions"><a class="btn" href="#ask">문의하기</a></div>' +
      '</div>' +
    '</article>';
  }).join('');

  /* 수업 사진: 누르면 크게 (← → 로 넘기기) */
  W.classes.forEach(function (c) {
    u.photoGallery(c.photos, $('wsPhotos-' + c.id), $('photoModal'));
  });

  /* 예약 · 문의: 프로그램 이름 */
  $('wsPrograms').textContent = W.classes.map(function (c) { return c.name; }).join(' · ');
})();
