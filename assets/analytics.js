/* 访问统计：GoatCounter（隐私友好 / 无 Cookie）
   未配置 SITE_CONFIG.goatcounter 时不会加载任何脚本，也不会发起网络请求。
   可选 pathPrefix：同一 GoatCounter 站点下用路径前缀区分多个前端项目
   （GoatCounter 的多站点功能存在已知问题，见 arp242/goatcounter#741）。 */
(function () {
  'use strict';
  var cfg = window.SITE_CONFIG || {};
  if (!cfg.goatcounter) return;
  if (cfg.pathPrefix) {
    window.goatcounter = window.goatcounter || {};
    window.goatcounter.path = function (p) {
      p = p || location.pathname;
      if (p.indexOf(cfg.pathPrefix) === 0) return p;
      return cfg.pathPrefix + p;
    };
  }
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', cfg.goatcounter);
  document.head.appendChild(s);
})();
