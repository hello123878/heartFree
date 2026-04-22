/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Sparkles, 
  ChevronRight, 
  Activity, 
  Calendar,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { translateEmotion } from '../lib/translations';
import { AppState } from '../types';

interface DashboardProps {
  state: AppState;
  onStartTalking: () => void;
}

export default function Dashboard({ state, onStartTalking }: DashboardProps) {
  const latestEntry = state.entries[0];
  const activePlan = state.activePlan;

  return (
    <div className="space-y-8">
      {/* Welcome Card */}
      <section className="space-y-4">
        <h2 className="text-2xl font-serif text-slate-700">
          你好，今天感觉如何？
        </h2>
        <div 
          onClick={onStartTalking}
          className="bg-[var(--color-brand-primary)] rounded-3xl p-6 text-white shadow-xl shadow-teal-900/10 relative overflow-hidden group cursor-pointer"
        >
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles size={20} className="text-teal-200" />
              <span className="text-sm font-medium text-teal-100 uppercase tracking-widest">深度倾诉</span>
            </div>
            <p className="text-lg leading-relaxed opacity-90">
              告诉我你的压力或困扰，<br />
              让 AI 助你理清思绪。
            </p>
            <div className="flex items-center gap-1 text-teal-200 font-medium group-hover:translate-x-1 transition-transform">
              立即开始 <ChevronRight size={18} />
            </div>
          </div>
          {/* Decorative circles */}
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -left-8 -bottom-8 w-24 h-24 bg-teal-400/20 rounded-full blur-2xl" />
        </div>
      </section>

      {/* Mood Summary */}
      {latestEntry && (
        <section className="space-y-4">
          <div className="flex justify-between items-end">
            <h3 className="text-lg font-medium text-slate-600">最近状态</h3>
            <span className="text-xs text-slate-400">上次更新: {new Date(latestEntry.timestamp).toLocaleDateString()}</span>
          </div>
          <div className="glass-panel rounded-3xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center">
                  <Activity className="text-[var(--color-brand-primary)]" size={24} />
                </div>
                <div>
                  <p className="font-medium text-slate-800">情绪指数</p>
                  <p className="text-sm text-slate-500">
                    {latestEntry.moodScore > 7 ? '状态较好' : latestEntry.moodScore > 4 ? '状态平稳' : '需要关注'}
                  </p>
                </div>
              </div>
              <div className="text-3xl font-serif text-[var(--color-brand-primary)]">
                {latestEntry.moodScore}/10
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {latestEntry.diagnosis.coreEmotions.map(emotion => (
                <span key={emotion} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">
                  #{translateEmotion(emotion)}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Active Plan */}
      {activePlan && (
        <section className="space-y-4">
          <h3 className="text-lg font-medium text-slate-600">改进计划</h3>
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
                <Calendar size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-slate-800">{activePlan.name}</h4>
                <p className="text-xs text-slate-400">{activePlan.longTerm.duration}</p>
              </div>
            </div>
            
            <div className="space-y-3">
              {activePlan.longTerm.dailySteps.slice(0, 1).map((step, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="mt-1">
                    <div className="w-5 h-5 rounded-full border-2 border-teal-200 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-teal-500" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700">第 {step.day} 天: {step.task}</p>
                    <p className="text-xs text-slate-500 mt-1">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full py-3 bg-[var(--color-brand-secondary)] text-[var(--color-brand-primary)] rounded-2xl text-sm font-semibold hover:bg-teal-100 transition-colors">
              查看详细计划
            </button>
          </div>
        </section>
      )}

      {/* Empty State Tips */}
      {!latestEntry && (
        <div className="space-y-6">
          <div className="glass-panel rounded-3xl p-8 text-center space-y-4 border-dashed border-2 border-teal-100/50">
            <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto text-teal-400">
              <Sparkles size={32} />
            </div>
            <div className="space-y-2">
              <p className="font-serif text-xl text-slate-700">开始你的第一步</p>
              <p className="text-sm text-slate-500 px-4">
                还没有记录？点击下方的“深度倾诉”，告诉我你当下的任何感受。
              </p>
            </div>
          </div>
          
          <div className="space-y-4">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center">或者选择当前心情</p>
            <div className="grid grid-cols-4 gap-3">
              {['😌', '😔', '😤', '😨'].map((emoji, i) => (
                <button 
                  key={i} 
                  onClick={onStartTalking}
                  className="h-16 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center text-2xl hover:bg-teal-50 hover:border-teal-100 transition-all active:scale-90"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
