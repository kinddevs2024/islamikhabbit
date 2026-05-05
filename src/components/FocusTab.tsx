/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Play, Pause, RotateCcw, Wind } from "lucide-react";

export function FocusTab() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [sessionCount, setSessionCount] = useState(0);

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      clearInterval(interval);
      setIsActive(false);
      setSessionCount(s => s + 1);
      // Play a subtle sound or notification logic could go here
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(25 * 60);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const progress = ((25 * 60 - timeLeft) / (25 * 60)) * 100;

  return (
    <div className="max-w-xl mx-auto h-[70vh] flex flex-col items-center justify-center space-y-16">
      <div className="text-center space-y-4">
        <span className="title-small text-brand-accent">Режим «Глубокой работы»</span>
        <h2 className="text-4xl font-light text-white tracking-tight">Тайм-менеджмент-пост</h2>
        <p className="text-brand-muted max-w-sm italic text-sm">
          «Твоя автономия — высшая ценность. Ты можешь продолжить работу, а можешь выбрать отдых».
        </p>
      </div>

      <div className="relative w-80 h-80 flex items-center justify-center">
        {/* Progress ring */}
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle
            cx="160"
            cy="160"
            r="150"
            stroke="currentColor"
            strokeWidth="1"
            fill="transparent"
            className="text-white/5"
          />
          <motion.circle
            cx="160"
            cy="160"
            r="150"
            stroke="currentColor"
            strokeWidth="2"
            fill="transparent"
            strokeDasharray="942.4"
            animate={{ strokeDashoffset: 942.4 - (942.4 * progress) / 100 }}
            className="text-brand-accent drop-shadow-[0_0_8px_rgba(79,209,197,0.5)]"
            transition={{ duration: 1, ease: "linear" }}
          />
        </svg>

        <div className="text-center relative z-10 glass rounded-full w-64 h-64 flex flex-col items-center justify-center border-white/5">
          <span className="text-7xl font-sans font-extralight tracking-tighter text-white">
            {formatTime(timeLeft)}
          </span>
          <p className="text-[10px] uppercase tracking-[0.4em] text-brand-muted mt-3 font-bold opacity-50">
            {isActive ? 'Поток' : 'Статика'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-10">
        <button
          onClick={resetTimer}
          className="p-4 rounded-full border border-white/10 text-brand-muted hover:text-white hover:bg-white/5 transition-all"
        >
          <RotateCcw size={20} />
        </button>
        
        <button
          onClick={toggleTimer}
          className="w-20 h-20 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center shadow-2xl backdrop-blur-md hover:bg-white/20 transition-all group"
        >
          {isActive ? <Pause size={28} /> : <Play size={28} className="ml-1 text-brand-accent group-hover:text-white" />}
        </button>

        <button
          className="p-4 rounded-full border border-white/10 text-brand-muted hover:text-white hover:bg-white/5 transition-all"
        >
          <Wind size={20} />
        </button>
      </div>

      <div className="flex gap-3">
        {[...Array(4)].map((_, i) => (
          <div 
            key={i} 
            className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
              i < sessionCount ? 'bg-brand-accent shadow-[0_0_8px_rgba(79,209,197,0.8)]' : 'bg-white/10'
            }`} 
          />
        ))}
      </div>
    </div>
  );
}
