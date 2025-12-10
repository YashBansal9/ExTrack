import React, { useState } from 'react';
import { Transaction } from '../types';
import { getFinancialAdvice } from '../services/geminiService';
import { Sparkles, Send, Bot } from 'lucide-react';

interface AIAdvisorProps {
  transactions: Transaction[];
}

export const AIAdvisor: React.FC<AIAdvisorProps> = ({ transactions }) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const performSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setResponse(null);
    const result = await getFinancialAdvice(transactions, searchQuery);
    setResponse(result);
    setLoading(false);
  };

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(query);
  };

  const handleQuickPrompt = (prompt: string) => {
    setQuery(prompt);
    performSearch(prompt);
  };

  const suggestions = [
    "How can I save more money?",
    "What are my biggest expenses?",
    "Analyze my spending habits",
    "Am I spending too much on entertainment?"
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in lg:h-[calc(100vh-140px)]">
      {/* Chat Area */}
      <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col overflow-hidden h-[600px] lg:h-auto order-1">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
          <Bot className="text-indigo-600" size={20} />
          <h3 className="font-bold text-slate-800">Financial Advisor AI</h3>
        </div>

        <div className="flex-1 p-6 overflow-y-auto bg-white custom-scrollbar">
          {!response && !loading && (
             <div className="h-full flex flex-col items-center justify-center text-center opacity-60">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4 text-indigo-500">
                    <Sparkles size={32} />
                </div>
                <h4 className="text-lg font-bold text-slate-800 mb-2">Ask me anything about your finances</h4>
                <p className="text-slate-500 max-w-md">
                    I analyze your transaction history to provide personalized insights and actionable advice.
                </p>
             </div>
          )}

          {loading && (
            <div className="flex gap-4 max-w-3xl animate-pulse">
                <div className="w-10 h-10 rounded-full bg-indigo-100 shrink-0"></div>
                <div className="space-y-3 flex-1">
                    <div className="h-4 bg-slate-100 rounded w-3/4"></div>
                    <div className="h-4 bg-slate-100 rounded w-1/2"></div>
                    <div className="h-4 bg-slate-100 rounded w-5/6"></div>
                </div>
            </div>
          )}

          {response && (
            <div className="flex gap-4">
               <div className="w-10 h-10 rounded-full bg-indigo-600 shrink-0 flex items-center justify-center text-white mt-1">
                  <Bot size={20} />
               </div>
               <div className="bg-indigo-50 rounded-2xl rounded-tl-none p-5 text-slate-800 shadow-sm flex-1">
                  {/* prose class requires tailwind typography plugin, added styles for fallback */}
                  <div 
                    className="prose prose-indigo prose-sm max-w-none [&>p]:mb-3 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-3 [&>li]:mb-1" 
                    dangerouslySetInnerHTML={{__html: response}} 
                  />
               </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-100 bg-white">
            <form onSubmit={handleAsk} className="relative">
                <input
                    type="text"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="Ask about your spending..."
                    className="w-full pl-4 pr-12 py-3 bg-slate-100 border-transparent focus:bg-white border focus:border-indigo-500 rounded-xl outline-none transition-all"
                />
                <button 
                    type="submit"
                    disabled={loading || !query.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                >
                    <Send size={16} />
                </button>
            </form>
        </div>
      </div>

      {/* Sidebar Suggestions */}
      <div className="bg-slate-900 rounded-2xl shadow-lg p-6 text-white flex flex-col h-fit lg:h-auto order-2">
         <h3 className="font-bold text-lg mb-1 flex items-center gap-2">
            <Sparkles size={18} className="text-amber-400"/> 
            Quick Prompts
         </h3>
         <p className="text-slate-400 text-sm mb-6">Not sure what to ask? Try these.</p>
         
         <div className="space-y-3">
            {suggestions.map((s, i) => (
                <button 
                    key={i}
                    onClick={() => handleQuickPrompt(s)}
                    className="w-full text-left p-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/5 transition-all text-sm font-medium"
                >
                    {s}
                </button>
            ))}
         </div>

         <div className="mt-auto pt-6 border-t border-white/10 hidden lg:block">
            <p className="text-xs text-slate-500">
                AI analysis is based on your current visible transaction history.
            </p>
         </div>
      </div>
    </div>
  );
};