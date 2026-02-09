
import React, { useState } from 'react';
import { MenuItem, Order } from '../types';
import { geminiService } from '../services/geminiService';

interface AIInsightsProps {
  orders: Order[];
  menu: MenuItem[];
}

const AIInsights: React.FC<AIInsightsProps> = ({ orders, menu }) => {
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState<string>('');

  const generateInsights = async () => {
    setLoading(true);
    const result = await geminiService.getBusinessInsights({ orders, menu });
    setInsights(result);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-slate-900 to-indigo-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
              <span className="animate-pulse">✨</span>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-200">AI Powered Analytics</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black leading-tight">Grow Your Restaurant with AI Intelligence</h2>
            <p className="text-slate-300 text-lg leading-relaxed max-w-xl">
              Gemini analyzes your real-time sales data, menu popularity, and inventory to give you actionable strategic advice.
            </p>
            <button 
              onClick={generateInsights}
              disabled={loading}
              className="px-8 py-4 bg-orange-500 hover:bg-orange-600 disabled:bg-slate-700 text-white rounded-2xl font-bold text-lg shadow-xl shadow-orange-500/30 transition-all active:scale-95"
            >
              {loading ? (
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Analyzing Business Data...
                </div>
              ) : 'Generate Performance Insights'}
            </button>
          </div>
          <div className="w-full md:w-1/3 aspect-square bg-white/5 rounded-[2rem] border border-white/10 flex items-center justify-center relative">
             <div className="absolute inset-0 bg-orange-500/20 blur-[100px] rounded-full" />
             <div className="text-8xl animate-bounce">💡</div>
          </div>
        </div>
      </div>

      {insights && (
        <div className="bg-white rounded-3xl p-10 border border-slate-100 shadow-xl animate-in fade-in slide-in-from-bottom-5 duration-700">
          <h3 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
            <span className="text-3xl">📝</span> Your Strategic Roadmap
          </h3>
          <div className="prose prose-slate max-w-none prose-p:text-slate-600 prose-p:leading-loose prose-h3:text-indigo-900 prose-ul:list-disc">
            <div dangerouslySetInnerHTML={{ __html: insights.replace(/\n/g, '<br/>') }} />
          </div>
          <div className="mt-10 p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-sm font-medium text-slate-500 italic">
              "This analysis is generated using real-time data from your current dashboard state. For best results, ensure all orders are closed daily."
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIInsights;
