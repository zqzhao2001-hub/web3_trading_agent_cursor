import { NextResponse } from "next/server";
import { getMockStrategies } from "@/lib/strategies-mock";

/**
 * GET /api/strategies
 * 当前返回演示卡片；接入 X API v2 或合规数据商后在此拉取/缓存真实数据。
 */
export async function GET() {
  const items = getMockStrategies();
  return NextResponse.json({
    source: "mock",
    items,
    notice:
      "以下为演示数据。生产环境请使用 X 官方 API 或授权数据服务，并遵守平台条款与当地法规。",
  });
}
