/* 访问统计：GoatCounter（隐私友好 / 无 Cookie）
   未配置 SITE_CONFIG.goatcounter 时不会加载任何脚本，也不会发起网络请求。
   可选 path：多个项目共用同一站点时，用固定 path 区分（写入 data-goatcounter-settings）。 */
(function () {
  'use strict';
  var cfg = window.SITE_CONFIG || {};
  if (!cfg.goatcounter) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', cfg.goatcounter);
  if (cfg.path) {
    s.setAttribute('data-goatcounter-settings', JSON.stringify({ path: cfg.path }));
  }
  document.head.appendChild(s);
})();
