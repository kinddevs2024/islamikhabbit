/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, User, Sparkles } from "lucide-react";
import { Message } from "../types";
import { chatWithArchitect } from "../geminiService";

export function ChatTab() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: 'Приветствую. Я здесь, чтобы помочь тебе в поиске осознанности, глубокой работе и изучении мудрости. О чем ты хотел бы поговорить сегодня?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await chatWithArchitect([...messages, userMessage]);
      setMessages(prev => [...prev, { role: 'model', content: response }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'model', content: 'Приношу извинения, возникла техническая сложность в нашем диалоге.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[78vh] flex flex-col pt-8 relative">
      <div className="flex-1 overflow-y-auto px-6 pb-24 space-y-10 scrollbar-hide">
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-5 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border border-white/10 ${
                  msg.role === 'user' ? 'bg-brand-accent/20 text-brand-accent shadow-[0_0_15px_rgba(79,209,197,0.2)]' : 'bg-white/5 text-white'
                }`}>
                  {msg.role === 'user' ? <User size={18} /> : <Sparkles size={18} />}
                </div>
                <div className={`px-6 py-4 rounded-3xl leading-relaxed text-[15px] ${
                  msg.role === 'user' 
                    ? 'bg-brand-accent/5 border border-brand-accent/20 rounded-tr-none text-white' 
                    : 'glass-dark rounded-tl-none text-brand-ink shadow-lg'
                }`}>
                  {msg.content}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <div className="flex justify-start gap-5">
             <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 text-white flex items-center justify-center animate-pulse">
               <Sparkles size={18} />
             </div>
             <div className="glass-dark px-6 py-4 rounded-3xl rounded-tl-none italic text-brand-muted text-sm flex items-center gap-2">
               Архитектор погружен в размышления...
             </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      <div className="absolute bottom-4 left-0 right-0 px-6">
        <div className="max-w-3xl mx-auto relative group">
          <div className="absolute -inset-1 bg-brand-accent/10 rounded-[2rem] blur opacity-25 group-focus-within:opacity-50 transition duration-1000"></div>
          <div className="relative glass rounded-[2rem] overflow-hidden border-white/10">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Сформулируйте ваш запрос к Архитектору..."
              className="w-full bg-transparent text-white px-8 py-5 pr-16 focus:outline-none placeholder:text-brand-muted/50 text-sm"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 text-brand-accent hover:bg-brand-accent hover:text-brand-bg disabled:opacity-30 transition-all duration-300"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
