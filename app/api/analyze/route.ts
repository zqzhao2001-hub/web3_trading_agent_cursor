import { NextResponse } from "next/server";
import { analyzeRequestSchema, type AnalyzeResponse } from "@/lib/types";
import { mergeKeywordRisks } from "@/lib/risk-rules";
import { buildUserPayload } from "@/lib/prompt";
import { callOpenAICompatible, mockAnalyzeResponse } from "@/lib/llm";

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsedReq = analyzeRequestSchema.safeParse(json);
  if (!parsedReq.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsedReq.error.flatten() },
      { status: 400 },
    );
  }

  const payload = buildUserPayload(parsedReq.data);
  const fullText = `${parsedReq.data.message}\n${parsedReq.data.chain ?? ""}`;

  let result: AnalyzeResponse;
  let mode: "llm" | "mock";

  if (process.env.OPENAI_API_KEY) {
    try {
      const { parsed } = await callOpenAICompatible(payload);
      result = {
        ...parsed,
        risks: mergeKeywordRisks(fullText, parsed.risks),
      };
      mode = "llm";
    } catch (e) {
      const msg = e instanceof Error ? e.message : "LLM error";
      return NextResponse.json({ error: msg }, { status: 502 });
    }
  } else {
    result = mockAnalyzeResponse(parsedReq.data);
    result = {
      ...result,
      risks: mergeKeywordRisks(fullText, result.risks),
    };
    mode = "mock";
  }

  return NextResponse.json({ mode, result });
}
