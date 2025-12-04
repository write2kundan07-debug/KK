import React, { useState } from 'react';
import { Sparkles, Loader2, X } from 'lucide-react';
import { generateInboxSummary } from '../services/geminiService';
import { Notification } from '../types';

interface AISummaryProps {
  notifications: Notification[];
}

const AISummary: React.FC<AISummaryProps> = ({ notifications }) => {
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(true);

  const handleSummarize = async () => {
    setLoading(true);
    const result = await generateInboxSummary(notifications);
    setSummary(result);
    setLoading(false);
  };

  if (!visible) return null;

  return (
    <div className="mb-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl transform -skew-x-2"></div>
      <div className="relative bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-xl shadow-lg text-white">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-white/20 p-2 rounded-lg">
              <Sparkles className="w-5 h-5 text-yellow-300" />
            </div>
            <h3 className="font-semibold text-lg">Gemini Insight</h3>
          </div>
          <button onClick={() => setVisible(false)} className="text-white/60 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
        
        {!summary && !loading && (
          <div className="mt-2">
            <p className="text-indigo-100 text-sm mb-3">Your inbox has {notifications.length} items. Want a quick briefing?</p>
            <button 
              onClick={handleSummarize}
              className="bg-white text-indigo-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-50 transition shadow-sm active:scale-95"
            >
              Summarize My Inbox
            </button>
          </div>
        )}

        {loading && (
          <div className="flex items-center gap-2 mt-2 text-indigo-100">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span className="text-sm">Analyzing notifications...</span>
          </div>
        )}

        {summary && !loading && (
          <div className="mt-2 animate-fadeIn">
            <p className="text-white leading-relaxed font-medium">{summary}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AISummary;