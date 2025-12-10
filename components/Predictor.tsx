import React, { useState } from 'react';
import { Transaction } from '../types';
import { getExpenseForecast, PredictionResult } from '../services/geminiService';
import { Sparkles, TrendingUp, AlertCircle, ArrowRight, IndianRupee } from 'lucide-react';

interface PredictorProps {
  transactions: Transaction[];
}

export const Predictor: React.FC<PredictorProps> = ({ transactions }) => {
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [error, setError] = useState(false);

  const handleForecast = async () => {
    setLoading(true);
    setError(false);
    
    // Artificial delay to make it feel like "processing" if API is too fast
    // and to let the animation play
    try {
      const result = await getExpenseForecast(transactions);
      if (result) {
        setPrediction(result);
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const currentMonthExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      
      {/* Header Section */}
      <div className="text-center space-y-4 py-8">
        <div className="inline-flex items-center justify-center p-3 bg-violet-100 text-violet-600 rounded-2xl mb-2">
            <TrendingUp size={32} />
        </div>
        <h2 className="text-3xl font-bold text-slate-800">Expense Predictor</h2>
        <p className="text-slate-500 max-w-lg mx-auto">
          Our AI analyzes your past spending patterns, recurring bills, and habits to forecast your expenses for the upcoming month.
        </p>
      </div>

      {/* Action Section */}
      {!prediction && !loading && (
        <div className="flex justify-center">
          <button
            onClick={handleForecast}
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-violet-600 font-lg rounded-xl hover:bg-violet-700 hover:shadow-lg hover:-translate-y-1 focus:outline-none ring-offset-2 focus:ring-2 ring-violet-500"
          >
            <Sparkles className="mr-2 h-5 w-5 animate-pulse" />
            Generate Forecast
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="bg-white p-12 rounded-3xl shadow-sm border border-slate-100 text-center space-y-4">
           <div className="flex justify-center">
             <div className="relative">
               <div className="w-16 h-16 border-4 border-violet-100 border-t-violet-600 rounded-full animate-spin"></div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                 <Sparkles size={20} className="text-violet-600" />
               </div>
             </div>
           </div>
           <h3 className="text-lg font-bold text-slate-700">Analyzing Transaction History...</h3>
           <p className="text-slate-400 text-sm">Identifying recurring bills and spending trends</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="bg-red-50 p-6 rounded-2xl border border-red-100 text-center text-red-600">
           <p>Unable to generate forecast. Please ensure you have added some expense transactions first.</p>
        </div>
      )}

      {/* Results Section */}
      {prediction && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-scale-in">
          
          {/* Main Prediction Card */}
          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-violet-100 border border-violet-100 flex flex-col items-center justify-center text-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-violet-500 to-fuchsia-500"></div>
             <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Predicted Next Month</p>
             <div className="flex items-center text-5xl font-black text-slate-800 mb-2">
                <span className="text-2xl text-slate-400 font-bold mr-1">₹</span>
                {prediction.predictedAmount.toLocaleString()}
             </div>
             <p className={`text-sm font-medium px-3 py-1 rounded-full ${prediction.predictedAmount > currentMonthExpenses ? 'bg-red-50 text-red-500' : 'bg-emerald-50 text-emerald-600'}`}>
                {prediction.predictedAmount > currentMonthExpenses ? 'Higher' : 'Lower'} than current month
             </p>
          </div>

          {/* Analysis & Tips */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
               <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                 <div className="w-2 h-6 bg-violet-500 rounded-full"></div>
                 Analysis
               </h3>
               <p className="text-slate-600 leading-relaxed text-sm">
                 {prediction.analysis}
               </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-2xl border border-emerald-100">
               <h3 className="font-bold text-emerald-800 mb-2 flex items-center gap-2">
                 <Sparkles size={18} className="text-emerald-600" />
                 Smart Savings Tip
               </h3>
               <p className="text-emerald-700 leading-relaxed text-sm italic">
                 "{prediction.savingsTip}"
               </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};