/* CYAN — 시안 숍: 구매 안내 (네이버 쇼핑 링크는 data.js → shopStores) */
(function () {
  'use strict';

  var C = window.CYAN;
  var list = document.getElementById('shopStores');
  if (list) list.innerHTML = C.util.linkCards(C.data.shopStores);
})();
