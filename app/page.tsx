"use client";

import { useState } from "react";
import { ResultPanel } from "@/components/ResultPanel";
import { StrategyFeed } from "@/components/StrategyFeed";
import type { AnalyzeResponse } from "@/lib/types";

export default function HomePage() {
  const [message, setMessage] = useState("");
  const [chain, setChain] = useState("");
  const [riskLevel, setRiskLevel] = useState<"low" | "medium" | "high" | "">(
    "",
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [mode, setMode] = useState<"llm" | "mock" | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setResult(null);
    setMode(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          ...(chain.trim() ? { chain: chain.trim() } : {}),
          ...(riskLevel ? { riskLevel } : {}),
        }),
      });
      const json = (await res.json()) as {
        error?: string;
        mode?: "llm" | "mock";
        result?: AnalyzeResponse;
      };
      if (!res.ok) {
        throw new Error(json.error || `HTTP ${res.status}`);
      }
      if (json.result && json.mode) {
        setResult(json.result);
        setMode(json.mode);
      } else {
        throw new Error("响应格式异常");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "未知错误");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10 border-b border-slate-800 pb-8">
        <p className="text-sm font-medium text-sky-400/90">Prototype</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Web3 交易 Agent
        </h1>
        <p className="mt-3 max-w-2xl text-slate-400">
          用自然语言描述目标与约束，由大模型给出可分步操作与风险缓解思路；右侧为策略情报占位（可对接
          X API）。输出仅供学习参考，不构成投资建议。
        </p>
        <p className="mt-4">
          <a
            href="/panorama/index.html"
            className="text-sm font-medium text-sky-400 underline-offset-4 hover:text-sky-300 hover:underline"
          >
            打开 AI + Web3 交易全景图（七大场景与产品库）↗
          </a>
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-6">
          <form
            onSubmit={onSubmit}
            className="rounded-xl border border-slate-700/80 bg-slate-900/40 p-6 shadow-xl shadow-black/20"
          >
            <label className="block">
              <span className="text-sm font-medium text-slate-300">描述你的需求</span>
              <textarea
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                placeholder="例如：想在 Arbitrum 上用稳定币做中等风险的流动性策略，最多能接受本金波动 10%…"
                className="mt-2 w-full resize-y rounded-lg border border-slate-600/80 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-500/60 focus:outline-none focus:ring-1 focus:ring-sky-500/40"
              />
            </label>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="block sm:col-span-1">
                <span className="text-sm font-medium text-slate-300">链 / 网络（可选）</span>
                <input
                  type="text"
                  value={chain}
                  onChange={(e) => setChain(e.target.value)}
                  placeholder="Arbitrum、Ethereum…"
                  className="mt-2 w-full rounded-lg border border-slate-600/80 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-500/60 focus:outline-none focus:ring-1 focus:ring-sky-500/40"
                />
              </label>
              <label className="block sm:col-span-1">
                <span className="text-sm font-medium text-slate-300">风险承受（可选）</span>
                <select
                  value={riskLevel}
                  onChange={(e) =>
                    setRiskLevel(
                      e.target.value as "low" | "medium" | "high" | "",
                    )
                  }
                  className="mt-2 w-full rounded-lg border border-slate-600/80 bg-slate-950/60 px-3 py-2 text-sm text-slate-100 focus:border-sky-500/60 focus:outline-none focus:ring-1 focus:ring-sky-500/40"
                >
                  <option value="">未指定</option>
                  <option value="low">偏低</option>
                  <option value="medium">中等</option>
                  <option value="high">偏高</option>
                </select>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full rounded-lg bg-sky-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "分析中…" : "生成分析与风控"}
            </button>
          </form>

          <section className="rounded-xl border border-slate-700/80 bg-slate-900/30 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              策略情报（演示）
            </h2>
            <div className="mt-4">
              <StrategyFeed />
            </div>
          </section>
        </div>

        <div>
          <ResultPanel result={result} mode={mode} loading={loading} error={error} />
        </div>
      </div>
    </div>
  );
}
