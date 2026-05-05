/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Check, Trash2, Info, Loader2 } from "lucide-react";
import { Habit } from "../types";

export function HabitTab() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [newHabit, setNewHabit] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchHabits();
  }, []);

  const fetchHabits = async () => {
    try {
      const res = await fetch('/api/habits');
      const data = await res.json();
      setHabits(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleHabit = async (id: string) => {
    // Note: In a real app we'd update MongoDB here. 
    // For this demo, let's keep the local toggle but we should implement PUT /api/habits/:id
    const today = new Date().toISOString().split('T')[0];
    setHabits(prev => prev.map(h => {
      if (h._id === id) { // MongoDB use _id
        const isSet = h.completedDays.includes(today);
        return {
          ...h,
          completedDays: isSet 
            ? h.completedDays.filter(d => d !== today)
            : [...h.completedDays, today]
        };
      }
      return h;
    }));
  };

  const addHabit = async () => {
    if (!newHabit.trim()) return;
    try {
      const res = await fetch('/api/habits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newHabit, completedDays: [] })
      });
      const data = await res.json();
      setHabits(prev => [...prev, data]);
      setNewHabit('');
    } catch (err) {
      console.error(err);
    }
  };

  const removeHabit = (id: string) => {
    setHabits(prev => prev.filter(h => h.id !== id));
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="max-w-2xl mx-auto py-12 px-6 space-y-12">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <span className="title-small text-brand-accent">Трекер Свободы</span>
          <h2 className="text-4xl font-light text-white tracking-tight">Ритмы Жизни</h2>
          <p className="text-brand-muted text-sm italic">Вы вольны выбирать свой путь сегодня.</p>
        </div>
        <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl flex items-center gap-2 text-[10px] text-brand-accent font-bold uppercase tracking-[0.2em] shadow-xl">
          <Info size={14} />
          Без давления
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-brand-muted">
          <Loader2 className="animate-spin" size={32} />
          <p className="text-sm uppercase tracking-widest opacity-50">Синхронизация с базой мудрости...</p>
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence initial={false}>
            {habits.map((habit) => {
            const isCompletedToday = habit.completedDays.includes(today);
            return (
              <motion.div
                key={habit.id}
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="group flex items-center gap-6 p-6 glass border-white/5 rounded-3xl hover:bg-white/10 transition-all"
              >
                <button
                  onClick={() => toggleHabit(habit.id)}
                  className={`w-10 h-10 rounded-2xl border-2 flex items-center justify-center transition-all ${
                    isCompletedToday 
                      ? 'bg-brand-accent/20 border-brand-accent text-brand-accent shadow-[0_0_15px_rgba(79,209,197,0.3)]' 
                      : 'border-white/10 text-transparent hover:border-white/30'
                  }`}
                >
                  <Check size={20} strokeWidth={isCompletedToday ? 3 : 2} />
                </button>
                
                <div className="flex-1">
                    <span className={`block font-medium text-lg leading-none transition-all ${isCompletedToday ? 'text-brand-muted line-through opacity-40' : 'text-white'}`}>
                    {habit.title}
                    </span>
                    <div className="flex gap-1.5 mt-3">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all duration-700 ${i < 3 ? 'bg-brand-accent/50' : 'bg-white/5'}`} />
                        ))}
                    </div>
                </div>

                <button 
                  onClick={() => removeHabit(habit.id)}
                  className="p-2 opacity-0 group-hover:opacity-100 text-brand-muted hover:text-red-400 transition-all"
                >
                  <Trash2 size={20} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      )}

      <div className="pt-10 border-t border-white/5">
        <div className="flex gap-4 relative group">
          <input
            type="text"
            value={newHabit}
            onChange={(e) => setNewHabit(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addHabit()}
            placeholder="Вдохновляющая привычка..."
            className="flex-1 bg-transparent border-b border-white/10 py-3 focus:border-brand-accent outline-none text-lg text-white placeholder:text-brand-muted/30 transition-all"
          />
          <button
            onClick={addHabit}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-brand-accent hover:text-brand-bg transition-all shadow-xl"
          >
            <Plus size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}
