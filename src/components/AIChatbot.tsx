import React, { useState, useEffect, useRef } from 'react';
import { geminiService } from '../services/geminiService';
import { Send, Sparkles, Bot, User as UserIcon, Map as MapIcon, BookOpen, Scale, HelpCircle, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import ReactMarkdown from 'react-markdown';

interface Message {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export const AIChatbot = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (textToSend: string) => {
    const activeText = textToSend.trim();
    if (!activeText) return;

    const userMessage: Message = { role: 'user', parts: [{ text: activeText }] };
    setMessages(prev => [...prev, userMessage]);
    
    // If the input fits the state we clear it
    if (activeText === input) {
      setInput('');
    }
    
    setIsTyping(true);

    try {
      const response = await geminiService.chat(activeText, messages);
      const modelMessage: Message = { role: 'model', parts: [{ text: response }] };
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: Message = { 
        role: 'model', 
        parts: [{ text: "⚠️ System offline. Please check your developer credential settings or try again." }] 
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const featurePills = [
    { label: "📚 Recommendations", hint: "I want a machine learning book" },
    { label: "📊 Statistics & ML Stack", hint: "What statistics and machine learning concepts are involved in making BookBridge?" },
    { label: "⚖️ Price Comparisons", hint: "Compare prices of Data Science and Machine Learning" },
    { label: "🏛️ Find Libraries", hint: "Where are the nearby libraries and stores?" },
    { label: "🎁 Donate to NGOs", hint: "How do I donate school books to public NGOs?" }
  ];

  return (
    <div className="p-4 space-y-6 pb-24 bg-zinc-50 dark:bg-zinc-950 min-h-screen">
      <header className="space-y-2">
        <span className="text-emerald-500 text-xs font-bold uppercase tracking-widest bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full inline-block">
          Personal AI Companion
        </span>
        <h1 className="text-3xl font-black tracking-tight text-zinc-950 dark:text-zinc-50">BookBridge Smart Guide</h1>
        <p className="text-zinc-500 text-sm">
          Interactive assistance for book recommendations, price comparisons, secure verification, and navigation support.
        </p>
      </header>

      {/* Main chat viewport + guidelines split (Matches HTML design) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Helper Pills Sidebar for immediate queries (Col 4) */}
        <div className="lg:col-span-4 bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200/60 dark:border-zinc-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400">Helper Portals</h3>
          <p className="text-xs text-zinc-500 leading-relaxed">
            Click on any of our system chips to instantly trigger intelligent answers on alternative books, stores, or safety questions.
          </p>
          <div className="flex flex-col gap-2">
            {featurePills.map((pill, i) => (
              <button
                key={i}
                onClick={() => handleSend(pill.hint)}
                disabled={isTyping}
                className="w-full text-left p-3 bg-zinc-50 dark:bg-zinc-800/50 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 rounded-2xl border border-zinc-150 dark:border-zinc-700/60 transition-all text-xs font-medium cursor-pointer text-zinc-750 dark:text-zinc-200 flex items-center justify-between group"
              >
                <span>{pill.label}</span>
                <span className="text-[10px] text-zinc-400 group-hover:text-emerald-500 font-bold">Try →</span>
              </button>
            ))}
          </div>

          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-[11px] text-emerald-800 dark:text-emerald-300 space-y-1">
            <h4 className="font-bold flex items-center gap-1">🤖 Context Grounding</h4>
            <p>I have access to live listed items and nearby physical portals so you receive factual estimates.</p>
          </div>
        </div>

        {/* Chat Interface Container (Col 8) */}
        <div className="lg:col-span-8 bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-200/60 dark:border-zinc-800 shadow-sm flex flex-col h-[65vh]">
          {/* Header */}
          <div className="px-5 py-4 border-b border-zinc-150 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-900/50">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md shadow-emerald-500/15">
                🤖
              </div>
              <div>
                <h4 className="font-bold text-sm">BookBridge AI Agent</h4>
                <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Always Active</p>
              </div>
            </div>
            <span className="text-[10px] font-bold bg-zinc-200 dark:bg-zinc-850 py-1 px-2.5 rounded-full text-zinc-600 dark:text-zinc-400">
              Gemini 3.5 Flash
            </span>
          </div>

          {/* Message Area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4 px-6 py-10">
                <div className="w-14 h-14 bg-zinc-50 dark:bg-zinc-855 rounded-full flex items-center justify-center text-2xl shadow-inner">
                  💬
                </div>
                <div className="space-y-1 max-w-sm">
                  <h4 className="font-bold text-base">Your Personal Guide</h4>
                  <p className="text-xs text-zinc-400">
                    Ask questions about recommended JEE/UPSC topics, find stores, compare prices, or understand our security credentials.
                  </p>
                </div>
              </div>
            ) : (
              messages.map((msg, i) => {
                const isUser = msg.role === 'user';
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={i}
                    className={cn(
                      "flex gap-2.5 max-w-[85%] items-start animate-fade-in",
                      isUser ? "ml-auto flex-row-reverse" : "mr-auto"
                    )}
                  >
                    <div className={cn(
                      "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-sm font-bold shadow-sm",
                      isUser ? "bg-zinc-100 dark:bg-zinc-800" : "bg-emerald-500 text-white"
                    )}>
                      {isUser ? <UserIcon className="w-3.5 h-3.5" /> : "🤖"}
                    </div>
                    <div className={cn(
                      "p-3.5 rounded-2xl text-xs leading-relaxed font-medium shadow-inner",
                      isUser 
                        ? "bg-zinc-900 border border-zinc-900 dark:bg-white dark:border-white text-white dark:text-zinc-950 rounded-tr-none" 
                        : "bg-zinc-50 dark:bg-zinc-850/80 border border-zinc-100 dark:border-zinc-805 text-zinc-800 dark:text-zinc-100 rounded-tl-none"
                    )}>
                      <div className="markdown-body text-left prose prose-sm dark:prose-invert max-w-none">
                        <ReactMarkdown>{msg.parts[0].text}</ReactMarkdown>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}

            {isTyping && (
              <div className="flex gap-2.5 mr-auto items-center animate-pulse">
                <div className="w-7 h-7 bg-emerald-500 rounded-lg flex items-center justify-center text-sm">
                  🤖
                </div>
                <div className="bg-zinc-50 dark:bg-zinc-800 p-3 rounded-2xl rounded-tl-none border border-zinc-100 dark:border-zinc-705 flex gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
          </div>

          {/* Submission Form Footer */}
          <div className="p-3.5 bg-zinc-50/50 dark:bg-zinc-900/50 border-t border-zinc-150 dark:border-zinc-800">
            <div className="relative flex items-center gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                placeholder="Ask alternative suggestions, compare store prices..." 
                className="flex-1 bg-white dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-750 focus:border-emerald-500 dark:focus:border-emerald-500 rounded-2xl px-4 py-3 outline-none transition-all text-xs font-semibold"
              />
              <button 
                onClick={() => handleSend(input)}
                disabled={!input.trim() || isTyping}
                className="p-3 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 text-white rounded-2xl transition-colors shadow-lg shadow-emerald-500/10 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
