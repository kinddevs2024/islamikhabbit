/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { Upload, FileText, ChevronRight, BookOpen } from "lucide-react";

export function LibraryTab() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<null | string>(null);

  const simulateAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setResult(`## Резюме: "Путь к осознанности"
      
### Основные идеи:
1. **Автономия воли**: Развитие внутренней тишины через отказ от внешнего шума.
2. **Ритуалы фокуса**: Использование молитвы и медитации как якорей для глубокой работы.
3. **Минимализм**: Меньше, но лучше во всех аспектах бытия.

### Практические шаги:
- Установите 2 часа "технологического поста" каждое утро.
- Интегрируйте 15 минут чтения классики перед сном.`);
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6 space-y-12">
      <div className="space-y-2">
        <span className="title-small text-brand-accent">Интеллектуальный Багаж</span>
        <h2 className="text-4xl font-light text-white tracking-tight">Библиотека Смыслов</h2>
        <p className="text-brand-muted italic text-sm">Превращение сложных идей в структурированную мудрость.</p>
      </div>

      {!result ? (
        <div 
          onClick={simulateAnalysis}
          className="group relative border-2 border-dashed border-white/10 rounded-[2.5rem] p-20 flex flex-col items-center justify-center gap-8 cursor-pointer hover:border-brand-accent/40 transition-all bg-white/5 backdrop-blur-sm"
        >
          <div className="w-24 h-24 rounded-3xl bg-white/5 border border-white/10 text-brand-accent flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-accent group-hover:text-brand-bg transition-all duration-500 shadow-2xl">
            {isAnalyzing ? (
              <RefreshIcon className="animate-spin" />
            ) : (
              <Upload size={36} />
            )}
          </div>
          <div className="text-center">
            <p className="text-2xl font-light text-white">Загрузите документ</p>
            <p className="text-brand-muted text-sm mt-3 uppercase tracking-widest opacity-60">PDF • TXT • MARKDOWN</p>
          </div>
          
          {isAnalyzing && (
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '40%' }}
              className="h-0.5 bg-brand-accent shadow-[0_0_10px_#4fd1c5] rounded-full absolute bottom-12"
            />
          )}
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="glass border-white/5 rounded-[2rem] p-10 shadow-2xl relative overflow-hidden bg-white/5">
             <div className="absolute top-0 right-0 p-8 opacity-5">
               <FileText size={120} />
             </div>
             <div className="flex items-center gap-3 text-brand-accent mb-8 uppercase tracking-[0.3em] text-[10px] font-bold">
               <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" /> Результат анализа
             </div>
             <div className="relative z-10 prose prose-invert max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-brand-ink/90 leading-relaxed text-lg">
                {result}
                </pre>
             </div>
          </div>
          
          <button 
            onClick={() => setResult(null)}
            className="btn-glass text-brand-muted hover:text-white flex items-center gap-3 mx-auto"
          >
            Обработать новый файл <ChevronRight size={16} />
          </button>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
        <div className="p-8 glass-dark border-white/5 rounded-3xl flex gap-6 hover:bg-white/5 transition-all group cursor-pointer">
          <div className="p-4 bg-brand-accent/10 rounded-2xl text-brand-accent group-hover:bg-brand-accent group-hover:text-brand-bg transition-all">
            <BookOpen size={24} />
          </div>
          <div>
            <h4 className="font-medium text-white text-lg">Архив Мудрости</h4>
            <p className="text-xs text-brand-muted mt-2 leading-relaxed">Доступ к вашим сохраненным резюме и майнд-картам.</p>
          </div>
        </div>
        <div className="p-8 border border-white/5 rounded-3xl flex gap-6 opacity-40 cursor-not-allowed">
           <div className="p-4 bg-white/5 rounded-2xl text-brand-muted">
            <FileText size={24} />
          </div>
          <div>
            <h4 className="font-medium text-brand-muted text-lg">Майнд-карты</h4>
            <p className="text-xs text-brand-muted mt-2 leading-relaxed">Интеллектуальная визуализация сложных структур данных.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RefreshIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
    </svg>
  );
}
