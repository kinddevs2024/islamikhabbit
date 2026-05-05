/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { MessageSquare, Timer, Quote, CheckCircle2, BookOpen } from "lucide-react";
import { AppMode } from "../types";

interface NavigationProps {
  currentMode: AppMode;
  setMode: (mode: AppMode) => void;
}

const navItems: { mode: AppMode; label: string; icon: any }[] = [
  { mode: 'chat', label: 'Партнер', icon: MessageSquare },
  { mode: 'focus', label: 'Глубокая работа', icon: Timer },
  { mode: 'wisdom', label: 'Мудрость', icon: Quote },
  { mode: 'habits', label: 'Привычки', icon: CheckCircle2 },
  { mode: 'library', label: 'Библиотека', icon: BookOpen },
];

export function Navigation({ currentMode, setMode }: NavigationProps) {
  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-full flex items-center gap-1 z-50">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentMode === item.mode;
        
        return (
          <button
            key={item.mode}
            onClick={() => setMode(item.mode)}
            className={`relative px-4 py-3 rounded-full transition-all duration-300 flex items-center gap-2 group ${
              isActive ? 'text-white' : 'text-brand-muted hover:text-white'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="nav-pill"
                className="absolute inset-0 bg-white/10 rounded-full border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
              />
            )}
            <Icon 
              size={18} 
              strokeWidth={isActive ? 1.5 : 1} 
              className={isActive ? 'text-brand-accent' : 'group-hover:scale-110 transition-transform'}
            />
            <span className={`text-[11px] uppercase tracking-widest font-medium ${isActive ? 'block' : 'hidden md:block'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
