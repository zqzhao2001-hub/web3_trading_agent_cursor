"use client";

import { useEffect, useState } from "react";
import type { StrategyCard } from "@/lib/types";

type ApiPayload = {
  source: string;
  items: StrategyCard[];
  notice: string;
};

export function StrategyFeed() {
  const [data, setData] = useState<ApiPayload | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/strategies");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as ApiPayload;
        if (!cancelled) setData(json);
      } catch (e) {
        if (!cancelled) setErr(e instanceof Error ? e.message : "加载失败");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (err) {
    return (
      <p className="text-sm text-red-300/90">策略情报加载失败：{err}</p>
    );
  }

  if (!data) {
    return <p className="text-sm text-slate-500">加载策略情报…</p>;
  }

  return (
    <div className="space-y-4">
      <p className="text-xs leading-relaxed text-slate-500">{data.notice}</p>
      <ul className="space-y-3">
        {data.items.map((item) => (
          <li
            key={item.id}
            className="rounded-lg border border-slate-700/60 bg-slate-900/40 p-4 transition-colors hover:border-slate-600/80"
          >
            <div className="flex flex-wrap items-baseline gap-2">
              <h3 className="font-medium text-slate-100">{item.title}</h3>
              <span className="text-xs text-slate-500">
                [{item.source}]
                {item.author_handle ? ` ${item.author_handle}` : ""}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {item.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-sky-500/10 px-2 py-0.5 text-xs text-sky-300/90"
                >
                  {t}
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs text-amber-200/70">{item.risk_notes}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
