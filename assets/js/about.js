/* CYAN — 시안 소개: 시안을 짓던 날들 · 사계절 사진첩 (data.js → buildPhotos · seasonPhotos 에서 자동) */
(function () {
  'use strict';

  var C = window.CYAN, u = C.util, d = C.data;
  /* 시안을 짓던 날들 (data.js → buildPhotos) */
  var build = d.buildPhotos || [];
  var making = document.getElementById('making');
  if (making) {
    making.hidden = !build.length;
    u.photoGallery(build, document.getElementById('makingList'), document.getElementById('photoModal'));
  }

  var list = document.getElementById('seasonList');
  if (!list) return;

  var photos = d.seasonPhotos || [];
  document.getElementById('seasons').hidden = !photos.length;
  u.photoGallery(photos, list, document.getElementById('photoModal'));

  /* 계절 묶음마다 색을 입히고, 지금 계절에는 '지금' 표시 */
  var KEY = { '봄': 'spring', '여름': 'summer', '가을': 'autumn', '겨울': 'winter' };
  var m = new Date().getMonth() + 1;
  var now = m >= 3 && m <= 5 ? 'spring' : m >= 6 && m <= 8 ? 'summer' : m >= 9 && m <= 11 ? 'autumn' : 'winter';
  list.querySelectorAll('.photo-group').forEach(function (g) {
    var key = KEY[g.getAttribute('data-group')];
    if (!key) return;
    g.classList.add('is-' + key);
    if (key === now) g.querySelector('.photo-floor').insertAdjacentHTML('beforeend', ' <span class="season-now">지금</span>');
  });
})();
