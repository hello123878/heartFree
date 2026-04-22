/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  BookOpen, 
  Target, 
  Clock,
  ChevronDown,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { ImprovementPlan } from '../types';

interface LibraryProps {
  activePlan: ImprovementPlan | null;
}

export default function Library({ activePlan }: LibraryProps) {
  return (
    <div className="space-y-8 pb-12">
      <header className="space-y-2">
        <h2 className="text-2xl font-serif text-slate-800">疗愈方案</h2>
        <p className="text-sm text-slate-500">基于 CBT 的个性化改进建议</p>
      </header>

      {/* Active Plan Detail */}
      {activePlan ? (
        <section className="space-y-6">
          <div className="bg-[var(--color-brand-primary)] rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-teal-900/20">
            <div className="relative z-10 space-y-6">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-teal-200">当前执行中</span>
                  <h3 className="text-3xl font-serif">{activePlan.name}</h3>
                </div>
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/5">
                  <Target size={24} className="text-teal-200" />
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="flex items-center gap-1.5 text-sm text-teal-100 font-medium">
                  <Clock size={16} /> {activePlan.longTerm.duration}
                </div>
                <div className="w-1 h-1 rounded-full bg-teal-400" />
                <div className="text-sm text-teal-100 font-medium">目标: {activePlan.longTerm.goal}</div>
              </div>
            </div>
            {/* Pattern Overlay */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-widest px-2">每日任务路线</h4>
            <div className="space-y-4">
              {activePlan.longTerm.dailySteps.map((step, i) => (
                <div 
                  key={i}
                  className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm relative overflow-hidden"
                >
                  <div className="flex gap-4">
                    <div className="shrink-0 flex flex-col items-center gap-2">
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-serif text-lg ${i === 0 ? 'bg-[var(--color-brand-primary)] text-white' : 'bg-slate-50 text-slate-400'}`}>
                        {step.day}
                      </div>
                      {i < activePlan.longTerm.dailySteps.length - 1 && (
                        <div className="w-0.5 h-full bg-slate-100" />
                      )}
                    </div>
                    <div className="space-y-2 py-1">
                      <p className="font-bold text-slate-800 underline decoration-teal-100 decoration-4 underline-offset-4">{step.task}</p>
                      <p className="text-sm text-slate-500 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                  {i === 0 && (
                     <div className="absolute top-4 right-4">
                        <span className="text-[10px] bg-teal-50 text-teal-700 px-2 py-1 rounded font-bold uppercase">待完成</span>
                     </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <div className="glass-panel rounded-[2.5rem] p-12 text-center space-y-6 border-dashed">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
            <Lock size={40} />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-serif text-slate-700">方案库已就绪</h3>
            <p className="text-sm text-slate-500 px-4 leading-relaxed">
              目前还没有激活的疗愈方案。请通过“倾诉”来让 AI 根据你的状态生成专属计划。
            </p>
          </div>
          <button className="btn-secondary w-full max-w-[200px] mx-auto">
            浏览通用模版
          </button>
        </div>
      )}

      {/* Suggested Library Items (Static Placeholder) */}
      <section className="space-y-4">
        <h4 className="text-sm font-bold text-slate-800 uppercase tracking-widest px-2">常用 CBT 练习</h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-3">
             <div className="w-10 h-10 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center">
               <Target size={20} />
             </div>
             <p className="text-sm font-bold text-slate-800">4-7-8 呼吸法</p>
             <p className="text-[10px] text-slate-400">缓解焦虑 5分钟</p>
          </div>
          <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-3 text-slate-300">
             <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center">
               <Lock size={18} />
             </div>
             <p className="text-sm font-bold">正念冥想</p>
             <p className="text-[10px]">即将推出</p>
          </div>
        </div>
      </section>
    </div>
  );
}
