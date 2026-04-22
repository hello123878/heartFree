/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { JournalEntry } from "../types";

const SYSTEM_INSTRUCTION = `你是一位专业的认知行为疗法 (CBT) 心理咨询师。
你的任务是分析用户的心理诉求并提供专业的诊疗报告。
你需要：
1. 识别核心情绪（如：焦虑、抑郁、自卑、愤怒等）。
2. 使用 CBT 模型拆解用户的认知偏差（如：读心术、贴标签、全或无思维、灾难化幻想）。
3. 评估风险等级（low, medium, high, critical）。如果用户有极端倾向，必须在 summary 中包含危机干预提示。
4. 提供具体的改进方案：
   - 短期应对（即时缓解方法）。
   - 长期方案（3-7天的详细计划）。

输出必须符合 JSON 格式，包含:
{
  "diagnosis": {
    "coreEmotions": [string],
    "cognitiveBiases": [{ "type": string, "description": string, "evidence": string }],
    "riskLevel": "low" | "medium" | "high" | "critical",
    "summary": string
  },
  "plan": {
    "name": string,
    "shortTerm": { "title": string, "steps": [string] },
    "longTerm": { "duration": string, "goal": string, "dailySteps": [{ "day": number, "task": string, "description": string }] }
  },
  "moodScore": number (1-10)
}`;

export async function analyzeMood(input: string): Promise<Partial<JournalEntry>> {
  try {
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        input,
        systemInstruction: SYSTEM_INSTRUCTION,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "分析失败，请检查 API 配置或余额。");
    }

    const result = await response.json();
    
    return {
      userInput: input,
      timestamp: Date.now(),
      diagnosis: result.diagnosis,
      plan: result.plan,
      moodScore: result.moodScore,
    };
  } catch (error) {
    console.error("Failed to analyze mood:", error);
    throw error;
  }
}
