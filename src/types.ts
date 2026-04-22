/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type EmotionType = 'joy' | 'sadness' | 'anger' | 'anxiety' | 'burnout' | 'low-self-esteem' | 'neutral';

export interface Diagnosis {
  coreEmotions: EmotionType[];
  cognitiveBiases: {
    type: string;
    description: string;
    evidence: string;
  }[];
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  summary: string;
}

export interface ImprovementPlan {
  name: string;
  shortTerm: {
    title: string;
    steps: string[];
  };
  longTerm: {
    duration: string;
    goal: string;
    dailySteps: {
      day: number;
      task: string;
      description: string;
    }[];
  };
}

export interface JournalEntry {
  id: string;
  timestamp: number;
  userInput: string;
  diagnosis: Diagnosis;
  plan: ImprovementPlan;
  moodScore: number; // 1-10
}

export interface AppState {
  entries: JournalEntry[];
  currentEntry: JournalEntry | null;
  activePlan: ImprovementPlan | null;
}
