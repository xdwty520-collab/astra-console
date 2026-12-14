/* 站点配置：GoatCounter 访问统计（免费、无 Cookie）
   说明：GoatCounter 的多站点功能存在已知问题（arp242/goatcounter#741），
   因此本站使用主站 xdwty520 计数端点，并通过 pathPrefix 区分 /astra-console/ 流量。
   清空 goatcounter 字段即可停用统计。 */
window.SITE_CONFIG = {
  goatcounter: "https://xdwty520.goatcounter.com/count",
  pathPrefix: "/astra-console"
};
