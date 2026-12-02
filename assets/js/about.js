/* CYAN — 시안 소개: 시안의 사계절 (data.js → seasons 에서 자동) */
(function () {
  'use strict';

  var C = window.CYAN, u = C.util, d = C.data;
  var list = document.getElementById('seasonList');
  if (!list) return;

  var m = new Date().getMonth() + 1;
  var now = m >= 3 && m <= 5 ? 'spring' : m >= 6 && m <= 8 ? 'summer' : m >= 9 && m <= 11 ? 'autumn' : 'winter';
  var seasons = d.seasons || {};

  list.innerHTML = ['spring', 'summer', 'autumn', 'winter'].map(function (key) {
    var s = seasons[key] || {};
    var cls = 'season-tile' + (s.image ? ' has-photo' : '') + (key === now ? ' is-now' : '');
    return '<li class="' + cls + '">' +
      (s.image ? '<img src="' + u.esc(s.image) + '" alt="' + u.esc(s.caption || '') + '" loading="lazy">' : '') +
      '<span class="season-name">' + u.esc(s.caption || '') + '</span>' +
      (s.image ? '' : '<small>사진을 준비하고 있어요</small>') +
      (key === now ? '<span class="season-now">지금</span>' : '') +
    '</li>';
  }).join('');
})();
