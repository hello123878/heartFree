/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MessageSquare, 
  ChevronRight, 
  ShieldCheck, 
  Loader2,
  Lock
} from 'lucide-react';

interface LoginProps {
  onLogin: (user: any) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [method, setMethod] = useState<'phone' | 'wechat'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const handleSendCode = () => {
    if (phoneNumber.length !== 11) return;
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          phone: phoneNumber, 
          code, 
          type: method 
        }),
      });
      const data = await response.json();
      if (data.success) {
        onLogin(data.user);
      }
    } catch (error) {
      console.error("Login failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg-warm)] px-8 pt-20">
      <div className="space-y-4 mb-12">
        <div className="w-16 h-16 bg-[var(--color-brand-primary)] rounded-3xl flex items-center justify-center text-white shadow-xl shadow-teal-900/20 mx-auto">
          <ShieldCheck size={32} />
        </div>
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-serif text-slate-800">欢迎来到心镜</h1>
          <p className="text-sm text-slate-500">听见你的声音，照见你的改变</p>
        </div>
      </div>

      <div className="flex-1 space-y-8">
        <div className="flex bg-white/50 p-1 rounded-2xl border border-slate-200">
          <button 
            onClick={() => setMethod('phone')}
            className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${method === 'phone' ? 'bg-white shadow-sm text-[var(--color-brand-primary)]' : 'text-slate-400'}`}
          >
            手机登录
          </button>
          <button 
            onClick={() => setMethod('wechat')}
            className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${method === 'wechat' ? 'bg-white shadow-sm text-[var(--color-brand-primary)]' : 'text-slate-400'}`}
          >
            微信登录
          </button>
        </div>

        <AnimatePresence mode="wait">
          {method === 'phone' ? (
            <motion.div 
              key="phone"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-4"
            >
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <Phone size={18} />
                </div>
                <input 
                  type="tel"
                  placeholder="请输入手机号"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 11))}
                  className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-[var(--color-brand-primary)] transition-all"
                />
              </div>

              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <Lock size={18} />
                </div>
                <input 
                  type="text"
                  placeholder="验证码"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-32 focus:outline-none focus:border-[var(--color-brand-primary)] transition-all"
                />
                <button 
                  onClick={handleSendCode}
                  disabled={phoneNumber.length !== 11 || countdown > 0}
                  className="absolute right-2 top-2 bottom-2 px-4 rounded-xl text-xs font-semibold bg-[var(--color-brand-secondary)] text-[var(--color-brand-primary)] disabled:opacity-50 disabled:bg-slate-50 disabled:text-slate-400"
                >
                  {countdown > 0 ? `${countdown}s` : '获取验证码'}
                </button>
              </div>

              <button 
                onClick={handleLogin}
                disabled={isLoading || phoneNumber.length !== 11 || code.length < 4}
                className="w-full btn-primary py-4 flex items-center justify-center gap-2 mt-4"
              >
                {isLoading ? <Loader2 className="animate-spin" /> : '立即登录'}
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="wechat"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6 flex flex-col items-center py-4"
            >
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-green-500/20">
                <MessageSquare size={36} />
              </div>
              <div className="text-center space-y-1">
                <p className="font-semibold text-slate-800">微信一键登录</p>
                <p className="text-xs text-slate-400">我们将获取您的昵称和头像</p>
              </div>
              <button 
                onClick={handleLogin}
                className="w-full bg-green-500 text-white rounded-2xl py-4 font-semibold shadow-lg shadow-green-500/20 flex items-center justify-center gap-2 hover:bg-green-600 transition-all active:scale-95"
              >
                授权登录
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="py-8 space-y-4">
        <div className="flex items-center gap-2 justify-center text-[10px] text-slate-400 font-medium">
          <input type="checkbox" className="rounded-sm border-slate-300" defaultChecked />
          <span>我已阅读并同意《隐私政策》和《用户协议》</span>
        </div>
        <div className="text-center text-[10px] text-slate-300 uppercase tracking-widest font-bold">
          © 2026 心镜 AI 
        </div>
      </div>
    </div>
  );
}
