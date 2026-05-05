/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AppMode } from "./types";
import { Navigation } from "./components/Navigation";
import { ChatTab } from "./components/ChatTab";
import { FocusTab } from "./components/FocusTab";
import { WisdomTab } from "./components/WisdomTab";
import { HabitTab } from "./components/HabitTab";
import { LibraryTab } from "./components/LibraryTab";

export default function App() {
  const [currentMode, setCurrentMode] = useState<AppMode>('chat');

  const renderContent = () => {
    switch (currentMode) {
      case 'chat': return <ChatTab />;
      case 'focus': return <FocusTab />;
      case 'wisdom': return <WisdomTab />;
      case 'habits': return <HabitTab />;
      case 'library': return <LibraryTab />;
      default: return <ChatTab />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg relative overflow-x-hidden selection:bg-brand-accent/20 text-brand-ink">
      <div className="mesh-bg" />

      <header className="fixed top-0 left-0 right-0 p-8 flex justify-between items-center z-40">
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 bg-brand-accent/20 blur-xl rounded-full scale-150 animate-pulse" />
            <div className="w-12 h-12 border border-brand-accent/40 rounded-full flex items-center justify-center text-brand-accent backdrop-blur-sm transition-all duration-1000 group-hover:rotate-[360deg] group-hover:border-brand-accent group-hover:shadow-[0_0_30px_rgba(79,209,197,0.4)] relative z-10">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-8 h-8 drop-shadow-[0_0_10px_rgba(79,209,197,0.8)]">
                {/* Crescent with more thickness/detail */}
                <path d="M12 3a6.364 6.364 0 0 0 9 9 9 9 0 1 1-9-9Z" fill="rgba(79,209,197,0.1)" />
                {/* Geometric lines mimicking the reference architectural detail */}
                <path d="M12 7v10M7 12h10M9 9l6 6M15 9l-6 6" strokeWidth="0.5" opacity="0.4" />
                {/* Central Star/Light */}
                <circle cx="12" cy="12" r="0.5" fill="currentColor" className="animate-pulse" />
                <path d="M12 11v2M11 12h2" strokeWidth="1" />
              </svg>
            </div>
          </div>
          <div>
            <h1 className="text-lg font-light tracking-[0.2em] uppercase text-white">Архитектор Осознанности</h1>
            <p className="text-[10px] uppercase tracking-[0.3em] text-brand-accent font-bold -mt-0.5 opacity-80 decoration-brand-accent/30 decoration-2">Deep Work • Sovereignty</p>
          </div>
        </div>
        
        <div className="hidden sm:flex items-center gap-6 text-[11px] font-medium uppercase tracking-[0.2em] text-brand-muted">
          <span className="text-white/80">05 Мая 2026</span>
          <div className="w-[1px] h-4 bg-white/10" />
          <span className="text-brand-accent animate-pulse">Live Awareness</span>
        </div>
      </header>

      <main className="pt-32 pb-32 min-h-screen relative z-10 w-full max-w-7xl mx-auto px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMode}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Navigation currentMode={currentMode} setMode={setCurrentMode} />
    </div>
  );
}

