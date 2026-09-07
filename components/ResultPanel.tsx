import type { AnalyzeResponse } from "@/lib/types";

type Props = {
  result: AnalyzeResponse | null;
  mode: "llm" | "mock" | null;
  loading: boolean;
  error: string | null;
};

export function ResultPanel({ result, mode, loading, error }: Props) {
  if (loading) {
    return (
      <div className="rounded-xl border border-slate-700/80 bg-slate-900/40 p-8 text-slate-400">
        正在分析请求…
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-500/40 bg-red-950/30 p-6 text-red-200">
        <p className="font-medium text-red-100">请求失败</p>
        <p className="mt-2 text-sm opacity-90">{error}</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-slate-600/80 bg-slate-900/20 p-8 text-slate-500">
        提交左侧表单后，将在此展示意图摘要、建议步骤与风险清单。
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {mode === "mock" && (
        <div className="rounded-lg border border-amber-500/40 bg-amber-950/25 px-4 py-3 text-sm text-amber-100">
          当前为<strong className="mx-1">演示模式</strong>
          （未配置 <code className="rounded bg-black/30 px-1">OPENAI_API_KEY</code>
          ）。配置密钥后将调用大模型生成分析。
        </div>
      )}

      <section className="rounded-xl border border-slate-700/80 bg-slate-900/50 p-6 shadow-lg shadow-black/20">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-sky-400">
          意图摘要
        </h2>
        <p className="mt-3 leading-relaxed text-slate-200">{result.intent_summary}</p>
      </section>

      <section className="rounded-xl border border-slate-700/80 bg-slate-900/50 p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-sky-400">
          建议操作路径
        </h2>
        <ol className="mt-4 space-y-4">
          {result.recommended_steps.map((s) => (
            <li
              key={s.step}
              className="flex gap-4 rounded-lg border border-slate-700/50 bg-slate-950/40 p-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-500/20 text-sm font-mono text-sky-300">
                {s.step}
              </span>
              <div className="min-w-0 space-y-2">
                <p className="font-medium text-slate-100">{s.title}</p>
                <p className="text-sm leading-relaxed text-slate-400">{s.detail}</p>
                <p className="text-xs text-slate-500">
                  <span className="font-medium text-slate-400">验证：</span>
                  {s.verification}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-xl border border-slate-700/80 bg-slate-900/50 p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-amber-400/90">
          风险与缓解
        </h2>
        <ul className="mt-4 space-y-3">
          {result.risks.map((r) => (
            <li
              key={`${r.category}-${r.description.slice(0, 24)}`}
              className="rounded-lg border border-slate-700/40 bg-slate-950/30 p-4"
            >
              <p className="font-medium text-slate-200">{r.category}</p>
              <p className="mt-2 text-sm text-slate-400">{r.description}</p>
              <p className="mt-2 text-sm text-emerald-200/80">
                <span className="text-emerald-400/90">缓解：</span>
                {r.mitigation}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {result.clarifying_questions.length > 0 && (
        <section className="rounded-xl border border-slate-700/80 bg-slate-900/50 p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            需要补充的信息
          </h2>
          <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-slate-300">
            {result.clarifying_questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </section>
      )}

      <p className="rounded-lg border border-slate-700/60 bg-slate-950/50 px-4 py-3 text-xs leading-relaxed text-slate-500">
        {result.disclaimer}
      </p>
    </div>
  );
}
