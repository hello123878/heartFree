/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  History, 
  ChevronRight, 
  Calendar,
  Filter,
  BarChart3
} from 'lucide-react';
import { JournalEntry } from '../types';

interface JourneyProps {
  entries: JournalEntry[];
}

export default function Journey({ entries }: JourneyProps) {
  return (
    <div className="space-y-8 pb-12">
      <header className="flex justify-between items-center">
        <h2 className="text-2xl font-serif text-slate-800">心路历程</h2>
        <button className="text-slate-400 p-2"><Filter size={20} /></button>
      </header>

      {/* Mood Visualization (Placeholder/Simplified) */}
      <section className="glass-panel rounded-3xl p-6 space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 size={18} className="text-[var(--color-brand-primary)]" />
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">情绪趋势</h3>
        </div>
        
        {entries.length > 0 ? (
          <div className="h-40 flex items-end justify-between gap-1 px-2">
            {[...entries].reverse().slice(-10).map((entry, i) => (
              <div key={entry.id} className="group relative flex-1 flex flex-col items-center">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${entry.moodScore * 10}%` }}
                  className="w-full bg-[var(--color-brand-primary)] opacity-40 group-hover:opacity-100 rounded-t-lg transition-all duration-300"
                />
                <div className="absolute bottom-full mb-1 opacity-0 group-hover:opacity-100 bg-slate-800 text-white text-[10px] px-1 rounded transition-opacity">
                  {entry.moodScore}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-40 flex items-center justify-center text-slate-300 italic text-sm">
            暂无数据绘制趋势图
          </div>
        )}
        <div className="flex justify-between text-[10px] text-slate-400 px-2 uppercase font-bold tracking-tighter">
          <span>过去 10 次记录</span>
          <span>当前</span>
        </div>
      </section>

      {/* Entry List */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <History size={18} className="text-slate-400" />
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">历史记录</h3>
        </div>

        {entries.length > 0 ? (
          <div className="space-y-4">
            {entries.map((entry) => (
              <div 
                key={entry.id}
                className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-all group"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-400 font-medium flex items-center gap-1">
                      <Calendar size={12} /> {new Date(entry.timestamp).toLocaleDateString()}
                    </p>
                    <p className="text-sm font-semibold text-slate-700 line-clamp-1 group-hover:text-[var(--color-brand-primary)]">
                      {entry.userInput}
                    </p>
                  </div>
                  <div className="text-xl font-serif text-[var(--color-brand-primary)] bg-teal-50 px-2 rounded-lg">
                    {entry.moodScore}
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                   <div className="flex gap-1">
                    {entry.diagnosis.coreEmotions.slice(0, 2).map(e => (
                      <span key={e} className="text-[9px] bg-slate-50 text-slate-500 px-2 py-0.5 rounded border border-slate-100 uppercase">
                        {e}
                      </span>
                    ))}
                  </div>
                  <ChevronRight size={16} className="text-slate-300 group-hover:text-[var(--color-brand-primary)]" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-slate-400 italic">
            还没留下足迹...
          </div>
        )}
      </section>
    </div>
  );
}
