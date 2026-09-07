import { analyzeResponseSchema, type AnalyzeRequest, type AnalyzeResponse } from "./types";
import { buildSystemPrompt, buildUserPayload, defaultDisclaimer } from "./prompt";

function stripJsonFence(raw: string): string {
  let t = raw.trim();
  if (t.startsWith("```")) {
    t = t.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");
  }
  return t.trim();
}

export async function callOpenAICompatible(
  userPayload: string,
): Promise<{ raw: string; parsed: AnalyzeResponse }> {
  const apiKey = process.env.OPENAI_API_KEY;
  const base = (process.env.OPENAI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not set");
  }

  const body = {
    model,
    temperature: 0.4,
    response_format: { type: "json_object" as const },
    messages: [
      { role: "system" as const, content: buildSystemPrompt() },
      { role: "user" as const, content: userPayload },
    ],
  };

  const res = await fetch(`${base}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`LLM HTTP ${res.status}: ${errText.slice(0, 500)}`);
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string | null } }[];
  };
  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error("Empty LLM response");
  }

  const raw = stripJsonFence(content);
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    throw new Error("LLM returned non-JSON");
  }

  const parsed = analyzeResponseSchema.parse(json);
  return { raw, parsed };
}

export function mockAnalyzeResponse(req: AnalyzeRequest): AnalyzeResponse {
  return {
    intent_summary:
      "你希望了解如何在链上进行加密资产相关操作，并关注风险控制。当前为演示模式（未配置 OPENAI_API_KEY），以下为占位输出。",
    recommended_steps: [
      {
        step: 1,
        title: "明确目标与约束",
        detail:
          "写出链/网络、资产（如 ETH/USDC）、可接受的最大亏损与时间周期；不确定项先查官方文档而非社群截图。",
        verification: "将目标与约束保存为笔记，并核对是否与钱包网络一致。",
      },
      {
        step: 2,
        title: "选择交互入口",
        detail:
          "仅通过项目官网或经核实的开源前端进入；安装钱包后单独验证域名与证书，避免搜索广告钓鱼。",
        verification: "在官方社群或文档交叉比对前端域名；小额试转确认收款地址。",
      },
      {
        step: 3,
        title: "最小化授权与分批试验",
        detail:
          "首次交互使用小额；代币授权用有限额度；涉及跨链/衍生品时先阅读清算与费用说明。",
        verification: "在区块浏览器核对 approve spender 与交易 calldata。",
      },
    ],
    risks: [
      {
        category: "市场波动",
        description: "加密资产价格可能在极短时间内剧烈波动。",
        mitigation: "只用可承受损失的资金，避免杠杆与单一标的过度集中。",
      },
      {
        category: "智能合约与审计",
        description: "协议可能存在漏洞或治理变更，历史表现不代表未来安全。",
        mitigation: "查阅审计摘要与紧急暂停机制，控制单协议敞口。",
      },
      {
        category: "操作与钓鱼",
        description: "错误地址、恶意授权与钓鱼站点是常见损失来源。",
        mitigation: "手动核对地址、书签官方站点、硬件钱包二次确认。",
      },
    ],
    clarifying_questions: [
      `你主要关注的是哪条链或哪类场景（现货 / DeFi / 永续 / NFT）？`,
      `可承受的最大本金损失比例大概是多少？`,
    ],
    disclaimer: defaultDisclaimer(),
  };
}
