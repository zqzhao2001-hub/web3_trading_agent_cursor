import type { StrategyCard } from "./types";

/** 占位数据：接入 X API 后由服务端替换 */
export function getMockStrategies(): StrategyCard[] {
  return [
    {
      id: "mock-1",
      source: "mock",
      author_handle: "@example_defi",
      posted_at: new Date().toISOString(),
      title: "稳定币理财前的授权与额度检查清单",
      summary:
        "强调分步骤 approve、用完撤销、优先官方前端；对新兴协议建议阅读审计与 TVL 变化而非单纯看 APY。",
      tags: ["DeFi", "授权", "风控"],
      risk_notes: "演示数据，非实时 X 抓取；接入 API 后需独立验证帖子真实性。",
    },
    {
      id: "mock-2",
      source: "mock",
      author_handle: "@example_research",
      posted_at: new Date().toISOString(),
      title: "跨链交互时的确认数与桥状态",
      summary:
        "大额跨链分多笔测试到账；关注官方状态页是否暂停；不同链确认数要求差异大。",
      tags: ["跨链", "桥", "操作纪律"],
      risk_notes: "情报摘要仅供参考，不构成交易建议。",
    },
  ];
}
