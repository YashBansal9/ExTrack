import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Receipt, Bot, Plus, Wallet, TrendingUp } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { TransactionList } from './components/TransactionList';
import { TransactionForm } from './components/TransactionForm';
import { AIAdvisor } from './components/AIAdvisor';
import { Predictor } from './components/Predictor';
import { getTransactions, saveTransaction, deleteTransaction } from './services/storageService';
import { Transaction } from './types';

// Main App Component
function App() {
  // --- STATE VARIABLES ---
  
  // 1. activeTab: Controls which screen is showing
  const [activeTab, setActiveTab] = useState<'dashboard' | 'transactions' | 'ai' | 'predictor'>('dashboard');
  
  // 2. transactions: Holds the list of all our income and expense data
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  
  // 3. isModalOpen: Controls if the "Add Transaction" pop-up is visible
  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- EFFECTS ---
  
  // Load data from LocalStorage when the app starts
  useEffect(() => {
    const savedData = getTransactions();
    setTransactions(savedData);
  }, []);

  // --- HANDLERS ---

  const handleSaveTransaction = (t: Transaction) => {
    const updated = saveTransaction(t); // Save to "database"
    setTransactions(updated);           // Update the screen
    setIsModalOpen(false);              // Close the pop-up
  };

  const handleDeleteTransaction = (id: string) => {
    const updated = deleteTransaction(id);
    setTransactions(updated);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-20 lg:w-64 bg-white border-r border-slate-200 flex flex-col sticky top-0 h-screen z-20">
        <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-100">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <Wallet size={20} />
          </div>
        </div>

        <nav className="p-4 space-y-2 flex-1">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center justify-center lg:justify-start lg:px-4 py-3 rounded-xl transition-all ${
              activeTab === 'dashboard' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
            }`}
          >
            <LayoutDashboard size={22} />
            <span className="ml-3 font-medium hidden lg:block">Overview</span>
          </button>
          
          <button
            onClick={() => setActiveTab('transactions')}
            className={`w-full flex items-center justify-center lg:justify-start lg:px-4 py-3 rounded-xl transition-all ${
              activeTab === 'transactions' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
            }`}
          >
            <Receipt size={22} />
            <span className="ml-3 font-medium hidden lg:block">Transactions</span>
          </button>

          <button
            onClick={() => setActiveTab('ai')}
            className={`w-full flex items-center justify-center lg:justify-start lg:px-4 py-3 rounded-xl transition-all ${
              activeTab === 'ai' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
            }`}
          >
            <Bot size={22} />
            <span className="ml-3 font-medium hidden lg:block">AI Advisor</span>
          </button>

          <button
            onClick={() => setActiveTab('predictor')}
            className={`w-full flex items-center justify-center lg:justify-start lg:px-4 py-3 rounded-xl transition-all ${
              activeTab === 'predictor' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
            }`}
          >
            <TrendingUp size={22} />
            <span className="ml-3 font-medium hidden lg:block">Predictor</span>
          </button>
        </nav>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        
        {/* TOP HEADER */}
        <header className="h-16 bg-white/80 backdrop-blur border-b border-slate-200 flex items-center justify-between px-4 sm:px-8 z-10 shrink-0 relative">
          
          {/* Left: Active Tab Name */}
          <h2 className="text-xl font-bold text-slate-800 capitalize hidden sm:block w-32">
            {activeTab}
          </h2>

          {/* Center: APP NAME (Centered) */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2">
            <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 tracking-tight">
              ExTrack
            </span>
          </div>

          {/* Right: Add Transaction Button */}
          <div className="w-32 flex justify-end">
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium shadow-lg shadow-indigo-200 transition-all flex items-center gap-2"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">Add</span>
            </button>
          </div>
        </header>

        {/* SCROLLABLE PAGE CONTENT */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-6xl mx-auto">
            {/* Conditional Rendering: Show the component based on activeTab */}
            {activeTab === 'dashboard' && <Dashboard transactions={transactions} />}
            {activeTab === 'transactions' && <TransactionList transactions={transactions} onDelete={handleDeleteTransaction} />}
            {activeTab === 'ai' && <AIAdvisor transactions={transactions} />}
            {activeTab === 'predictor' && <Predictor transactions={transactions} />}
          </div>
        </div>
      </main>

      {/* POP-UP MODAL */}
      {isModalOpen && (
        <TransactionForm
          onSave={handleSaveTransaction}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}

export default App;