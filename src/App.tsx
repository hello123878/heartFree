/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  MessageCircle, 
  LineChart, 
  BookOpen, 
  Settings, 
  Plus,
  Sparkles,
  ChevronRight,
  Info
} from 'lucide-react';
import { JournalEntry, AppState } from './types';
import Dashboard from './components/Dashboard';
import Talk from './components/Talk';
import Journey from './components/Journey';
import Library from './components/Library';
import Login from './components/Login';

export default function App() {
  const [user, setUser] = useState<{id: string, name: string} | null>(() => {
    const saved = localStorage.getItem('mindmirror_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [activeTab, setActiveTab] = useState<'home' | 'talk' | 'journey' | 'library'>('home');
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('mindmirror_state');
    return saved ? JSON.parse(saved) : {
      entries: [],
      currentEntry: null,
      activePlan: null
    };
  });

  useEffect(() => {
    localStorage.setItem('mindmirror_state', JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('mindmirror_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('mindmirror_user');
    }
  }, [user]);

  const addEntry = (entry: JournalEntry) => {
    setState(prev => ({
      ...prev,
      entries: [entry, ...prev.entries],
      currentEntry: entry,
      activePlan: entry.plan
    }));
    setActiveTab('home');
  };

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div className="min-h-screen pb-24 max-w-md mx-auto relative bg-[var(--color-bg-warm)]">
      {/* Header */}
      <header className="px-6 py-8 flex justify-between items-end">
        <div>
          <span className="text-xs uppercase tracking-widest text-slate-400 font-medium mb-1 block">心理健康</span>
          <h1 className="text-4xl font-serif text-[var(--color-brand-primary)]">心镜</h1>
        </div>
        <button 
          onClick={() => setUser(null)}
          className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-[var(--color-brand-primary)] overflow-hidden"
        >
          <Settings size={20} />
        </button>
      </header>

      {/* Main Content */}
      <main className="px-6">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <Dashboard state={state} onStartTalking={() => setActiveTab('talk')} />
            </motion.div>
          )}
          {activeTab === 'talk' && (
            <motion.div
              key="talk"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
            >
              <Talk onDiagnosisComplete={addEntry} />
            </motion.div>
          )}
          {activeTab === 'journey' && (
            <motion.div
              key="journey"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Journey entries={state.entries} />
            </motion.div>
          )}
          {activeTab === 'library' && (
            <motion.div
              key="library"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Library activePlan={state.activePlan} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm glass-panel rounded-3xl px-4 py-3 flex justify-between items-center z-50">
        <NavButton 
          active={activeTab === 'home'} 
          onClick={() => setActiveTab('home')}
          icon={<Home size={22} />}
          label="首页"
        />
        <NavButton 
          active={activeTab === 'journey'} 
          onClick={() => setActiveTab('journey')}
          icon={<LineChart size={22} />}
          label="历程"
        />
        <div className="relative -mt-12">
          <button 
            onClick={() => setActiveTab('talk')}
            className={`w-16 h-16 rounded-full bg-[var(--color-brand-primary)] text-white shadow-xl shadow-teal-900/30 flex items-center justify-center transition-transform active:scale-90 ${activeTab === 'talk' ? 'scale-110' : ''}`}
          >
            <MessageCircle size={28} />
          </button>
        </div>
        <NavButton 
          active={activeTab === 'library'} 
          onClick={() => setActiveTab('library')}
          icon={<BookOpen size={22} />}
          label="方案"
        />
        <NavButton 
          active={activeTab === 'home'} // Placeholder for settings/profile
          onClick={() => {}}
          icon={<Settings size={22} />}
          label="设置"
        />
      </nav>

      {/* Disclaimers & Crisis Alert */}
      {activeTab === 'talk' && (
        <div className="fixed top-4 left-4 right-4 z-[60]">
           <CrisisAlert />
        </div>
      )}
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-colors ${active ? 'text-[var(--color-brand-primary)]' : 'text-slate-400'}`}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}

function CrisisAlert() {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex gap-3 items-start shadow-sm">
      <Info className="text-amber-600 shrink-0" size={18} />
      <p className="text-[10px] text-amber-800 leading-tight">
        <strong>免责声明：</strong>心镜 AI 为辅导工具而非医疗诊断。若有严重倾向，请联系心理援助热线。
      </p>
    </div>
  );
}

