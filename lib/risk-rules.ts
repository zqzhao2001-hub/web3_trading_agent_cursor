import type { AnalyzeRisk } from "./types";

/** Lightweight keyword → extra risks merged server-side after LLM output */
const RULES: { match: RegExp; risks: AnalyzeRisk[] }[] = [
  {
    match: /杠杆|永续|perp|perpetual|futures/i,
    risks: [
      {
        category: "永续 / 杠杆",
        description:
          "杠杆放大收益亦放大亏损，清算可能导致损失全部或超额抵押品；资金费率与标记价格机制需单独理解。",
        mitigation:
          "降低杠杆与仓位占比，设置止损与清算缓冲，先在小资金下熟悉交易所规则与风控参数。",
      },
    ],
  },
  {
    match: /授权|approve|无限授权/i,
    risks: [
      {
        category: "代币授权",
        description:
          "过大或无限额 ERC-20 approve 在恶意/被黑合约前可能导致资产被转走。",
        mitigation:
          "使用有限额度授权、定期 revoke、仅交互官方前端并核对合约地址与审计信息。",
      },
    ],
  },
  {
    match: /跨链|bridge|桥/i,
    risks: [
      {
        category: "跨链桥",
        description:
          "桥合约曾是重大安全事件高频点；到账时间与流动性依赖各链状态。",
        mitigation:
          "优先大额使用经过时间检验的桥，分批测试到账，关注官方暂停公告与区块确认数。",
      },
    ],
  },
  {
    match: /流动性|LP|池子|farming|质押/i,
    risks: [
      {
        category: "流动性与激励",
        description:
          "AMM 有无常损失；激励 APY 可能不可持续；智能合约与预言机风险共存。",
        mitigation:
          "理解 IL 曲线与退出路径，不迷信历史 APY，分散仓位并限制单协议敞口。",
      },
    ],
  },
];

export function mergeKeywordRisks(text: string, existing: AnalyzeRisk[]): AnalyzeRisk[] {
  const merged = [...existing];
  const seen = new Set(
    existing.map((r) => `${r.category}:${r.description.slice(0, 80)}`),
  );
  const haystack = text.toLowerCase();
  for (const { match, risks } of RULES) {
    if (!match.test(haystack)) continue;
    for (const r of risks) {
      const key = `${r.category}:${r.description.slice(0, 80)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push(r);
    }
  }
  return merged;
}
