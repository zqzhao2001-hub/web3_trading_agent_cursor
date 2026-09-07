import { z } from "zod";

export const analyzeRequestSchema = z.object({
  message: z.string().min(1).max(8000),
  chain: z.string().max(64).optional(),
  riskLevel: z.enum(["low", "medium", "high"]).optional(),
});

export type AnalyzeRequest = z.infer<typeof analyzeRequestSchema>;

export const analyzeStepSchema = z.object({
  step: z.number(),
  title: z.string(),
  detail: z.string(),
  verification: z.string(),
});

export const analyzeRiskSchema = z.object({
  category: z.string(),
  description: z.string(),
  mitigation: z.string(),
});

export const analyzeResponseSchema = z.object({
  intent_summary: z.string(),
  recommended_steps: z.array(analyzeStepSchema),
  risks: z.array(analyzeRiskSchema),
  clarifying_questions: z.array(z.string()),
  disclaimer: z.string(),
});

export type AnalyzeResponse = z.infer<typeof analyzeResponseSchema>;
export type AnalyzeRisk = z.infer<typeof analyzeRiskSchema>;
export type AnalyzeStep = z.infer<typeof analyzeStepSchema>;

export const strategyCardSchema = z.object({
  id: z.string(),
  source: z.enum(["x", "curated", "mock"]),
  author_handle: z.string().optional(),
  posted_at: z.string().optional(),
  title: z.string(),
  summary: z.string(),
  tags: z.array(z.string()),
  risk_notes: z.string(),
});

export type StrategyCard = z.infer<typeof strategyCardSchema>;
