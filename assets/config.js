/* 站点配置：GoatCounter 访问统计（免费、无 Cookie）
   说明：GoatCounter 的多站点功能存在已知问题（arp242/goatcounter#741），
   因此本站共用主站计数端点，并用 path 固定为 /astra-console/ 来区分流量。
   清空 goatcounter 字段即可停用统计。 */
window.SITE_CONFIG = {
  goatcounter: "https://xdwty520.goatcounter.com/count",
  path: "/astra-console/"
};
