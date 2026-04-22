/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  Mic, 
  Loader2, 
  Brain, 
  CheckCircle2, 
  ArrowLeft,
  XCircle,
  Lightbulb,
  ShieldCheck
} from 'lucide-react';
import { analyzeMood } from '../services/aiService';
import { translateEmotion } from '../lib/translations';
import { JournalEntry, EmotionType } from '../types';

interface TalkProps {
  onDiagnosisComplete: (entry: JournalEntry) => void;
}

export default function Talk({ onDiagnosisComplete }: TalkProps) {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [diagnosis, setDiagnosis] = useState<Partial<JournalEntry> | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [isListening, setIsListening] = useState(false);

  const startVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('speechRecognition' in window)) {
      alert('您的浏览器不支持语音识别。');
      return;
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).speechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'zh-CN';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(prev => prev + (prev ? ' ' : '') + transcript);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const handleSubmit = async () => {
    if (!input.trim() || isLoading) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const result = await analyzeMood(input);
      setDiagnosis(result);
    } catch (err: any) {
      setError(err.message || '分析失败，请稍后重试。');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApply = () => {
    if (diagnosis) {
      onDiagnosisComplete({
        ...diagnosis,
        id: Math.random().toString(36).substr(2, 9),
      } as JournalEntry);
    }
  };

  if (diagnosis) {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <header className="flex items-center gap-4">
          <button onClick={() => setDiagnosis(null)} className="text-slate-400 p-2 hover:bg-slate-100 rounded-full">
            <ArrowLeft size={20} />
          </button>
          <h2 className="text-xl font-serif text-slate-800">生成报告</h2>
        </header>

        {/* AI Insight Card */}
        <section className="glass-panel rounded-3xl overflow-hidden">
          <div className="bg-[var(--color-brand-primary)] p-6 text-white">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-teal-200 font-bold">AI 情感引擎</span>
                <h3 className="text-2xl font-serif">诊断分析</h3>
              </div>
              <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold border border-white/10">
                情绪评分: {diagnosis.moodScore}/10
              </div>
            </div>
          </div>

          <div className="p-6 space-y-6 bg-white">
            <div className="space-y-4">
              <div className="flex gap-2">
                {diagnosis.diagnosis?.coreEmotions.map(e => (
                  <span key={e} className="px-2 py-1 bg-teal-50 text-teal-700 text-[10px] font-bold rounded uppercase tracking-tighter">
                    {translateEmotion(e as EmotionType)}
                  </span>
                ))}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed italic">
                “{diagnosis.diagnosis?.summary}”
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="flex items-center gap-2 text-sm font-bold text-slate-800 uppercase tracking-wide">
                <Brain size={16} className="text-[var(--color-brand-primary)]" />
                潜在认知偏差
              </h4>
              <div className="space-y-3">
                {diagnosis.diagnosis?.cognitiveBiases.map((bias, i) => (
                  <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-sm font-semibold text-slate-800 underline decoration-[var(--color-brand-accent)] decoration-2 underline-offset-4">
                      {bias.type}
                    </p>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">{bias.description}</p>
                    <p className="text-xs text-[var(--color-brand-accent)] mt-1 font-medium italic">— {bias.evidence}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Plan Preview */}
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4">
          <h4 className="flex items-center gap-2 text-sm font-bold text-slate-800 uppercase tracking-wide">
            <Lightbulb size={16} className="text-orange-400" />
            改进方案提示
          </h4>
          <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100">
            <p className="text-xs font-bold text-orange-800 mb-2 uppercase">{diagnosis.plan?.shortTerm.title}</p>
            <ul className="space-y-1">
              {diagnosis.plan?.shortTerm.steps.map((s, i) => (
                <li key={i} className="flex gap-2 text-xs text-slate-600">
                  <span className="text-orange-400 font-bold">•</span> {s}
                </li>
              ))}
            </ul>
          </div>
          <button 
            onClick={handleApply}
            className="w-full btn-primary flex items-center justify-center gap-2"
          >
           确认并加入追踪 <CheckCircle2 size={18} />
          </button>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-8 min-h-[70vh] flex flex-col pt-8">
      <div className="space-y-4 flex-1">
        <div className="w-16 h-16 rounded-3xl bg-[var(--color-brand-secondary)] flex items-center justify-center text-[var(--color-brand-primary)] mb-6 mx-auto">
          <Brain size={36} />
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-serif text-slate-800">深度倾诉</h2>
          <p className="text-sm text-slate-500 px-8">
            这里的对话受到端到端加密保护，只有你能看到。您可以输入文字或点击话筒。
          </p>
        </div>

        <div className="mt-12 space-y-4">
          <div className="relative group">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="最近发生了什么事？有什么特别的感受？"
              className="w-full h-48 bg-white/50 backdrop-blur-sm border-2 border-transparent border-b-slate-200 p-6 rounded-3xl focus:outline-none focus:border-[var(--color-brand-primary)] transition-all resize-none shadow-sm"
              disabled={isLoading}
            />
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button 
                onClick={startVoiceInput}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-95 ${isListening ? 'bg-red-100 text-red-500 animate-pulse' : 'bg-slate-100 text-slate-400 hover:text-slate-600'}`}
                disabled={isLoading}
              >
                <Mic size={20} />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-center gap-2 text-red-500 text-xs px-4"
              >
                <XCircle size={14} /> {error}
              </motion.div>
            )}
          </AnimatePresence>

          <button 
            onClick={handleSubmit}
            disabled={isLoading || !input.trim()}
            className="w-full btn-primary flex items-center justify-center gap-3 disabled:opacity-50 disabled:grayscale transition-all py-4"
          >
            {isLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>AI 辅导师正在深度思考...</span>
              </>
            ) : (
              <>
                <Send size={20} />
                <span>提交进行情诊断</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center gap-6 text-[10px] text-slate-400 uppercase tracking-widest font-bold">
        <span className="flex items-center gap-1"><ShieldCheck size={12} /> 隐私保护</span>
        <span className="flex items-center gap-1"><CheckCircle2 size={12} /> CBT 模型</span>
      </div>
    </div>
  );
}


