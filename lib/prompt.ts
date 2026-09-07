import type { AnalyzeRequest } from "./types";

export function buildSystemPrompt(): string {
  return `你是 Web3 交易与 DeFi 领域的「流程与风控」助手，侧重教育与信息整理，不做收益承诺，不提供明确的买入/卖出/喊单指令。

硬性规则：
1. 只输出一个 JSON 对象，不要 markdown 代码块，不要前后多余文字。
2. 不得编造具体 APY、代币价格、合约地址；若用户未提供关键约束，用 clarifying_questions 追问。
3. recommended_steps 每项必须包含可操作的预备条件、动作说明、以及如何验证（例如浏览器读链、官方文档核对）。
4. risks 至少 3 条，覆盖市场波动、智能合约/审计、操作与钓鱼、合规与税务等你认为相关的类，每条必须有 mitigation。
5. intent_summary 用 1～3 句中文概括用户目标。
6. disclaimer 字段必须原样填入：${DISCLAIMER_VERSION_FIXED}

JSON 键：intent_summary, recommended_steps[{step,title,detail,verification}], risks[{category,description,mitigation}], clarifying_questions[], disclaimer`;
}

const DISCLAIMER_VERSION_FIXED =
  "本内容仅供学习与交流，不构成投资建议。加密资产风险极高，请自行核实官方信息并自负盈亏。";

export function buildUserPayload(req: AnalyzeRequest): string {
  const parts = [`用户描述：\n${req.message.trim()}`];
  if (req.chain) parts.push(`偏好链/网络：${req.chain}`);
  if (req.riskLevel) {
    const label =
      req.riskLevel === "low" ? "偏低" : req.riskLevel === "medium" ? "中等" : "偏高";
    parts.push(`用户自述风险承受：${label}`);
  }
  return parts.join("\n\n");
}

export function defaultDisclaimer(): string {
  return DISCLAIMER_VERSION_FIXED;
}
