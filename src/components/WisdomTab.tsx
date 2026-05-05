/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, RefreshCw } from "lucide-react";

const wisdomList = [
  {
    text: "Поистине, дела оцениваются по намерениям...",
    source: "Аль-Бухари, Муслим",
    context: "Напоминание об искренности в начале любого дела."
  },
  {
    text: "Сильный верующий лучше и любимее Аллахом, чем слабый верующий, но в обоих есть благо.",
    source: "Муслим",
    context: "О важности самодисциплины и физической силы."
  },
  {
    text: "Воспользуйся пятью вещами до наступления пяти других: своей молодостью до старости, здоровьем до болезни, богатством до бедности, свободным временем до занятости...",
    source: "Аль-Хаким",
    context: "О ценности времени и глубокой работы."
  },
  {
    text: "Для того, кто вступил на путь поиска знаний, Аллах облегчит путь в Рай.",
    source: "Муслим",
    context: "Для интеллектуального роста."
  }
];

export function WisdomTab() {
  const [current, setCurrent] = useState(0);

  const nextWisdom = () => setCurrent((prev) => (prev + 1) % wisdomList.length);

  return (
    <div className="max-w-2xl mx-auto h-[70vh] flex flex-col justify-center items-center px-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.5 }}
          className="wisdom-card glass relative w-full border-white/5"
        >
          <Quote className="absolute -top-6 -left-6 text-brand-accent/10" size={80} />
          
          <div className="space-y-8 relative pt-4">
            <p className="text-2xl font-serif italic font-light leading-[1.6] text-white">
              «{wisdomList[current].text}»
            </p>
            
            <div className="flex justify-between items-end pt-8 border-t border-white/5">
              <div>
                <p className="text-xs uppercase tracking-widest font-bold text-brand-accent mb-1">Источник</p>
                <p className="text-sm font-medium text-white/80">{wisdomList[current].source}</p>
                <p className="text-[11px] text-brand-muted mt-1 uppercase tracking-tight">{wisdomList[current].context}</p>
              </div>
              
              <button
                onClick={nextWisdom}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all shadow-xl"
              >
                <RefreshCw size={20} className="text-brand-accent" />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      
      <div className="mt-16 text-center">
        <span className="title-small opacity-30">Светочь на пути к осознанности</span>
      </div>
    </div>
  );
}
