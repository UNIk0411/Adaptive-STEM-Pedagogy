'use client';

import React, { useState, useEffect } from 'react';
import { BookOpen } from 'lucide-react';

export default function ReflectionEngine() {
  const [learned, setLearned] = useState('');
  const [aiFlaws, setAiFlaws] = useState('');
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('reflectionHistory');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const handleSave = () => {
    if (!learned.trim() && !aiFlaws.trim()) return;
    
    const entry = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      learned,
      aiFlaws
    };
    
    const newHistory = [entry, ...history];
    setHistory(newHistory);
    localStorage.setItem('reflectionHistory', JSON.stringify(newHistory));
    
    setLearned('');
    setAiFlaws('');
  };

  return (
    <div className="glass-dark rounded-2xl overflow-hidden relative shadow-2xl group">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#1db954] to-[#1ed760] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="p-8 space-y-6">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <BookOpen size={18} className="text-[#1db954]" />
            <h2 className="text-lg font-bold text-white tracking-tight">Reflection Journal</h2>
          </div>
          <p className="text-sm text-gray-400">Document your learning and AI insights</p>
        </div>

        <div className="space-y-3">
          <textarea 
            className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-[#1db954] focus:ring-1 focus:ring-[#1db954] focus:outline-none transition-all text-white placeholder-gray-500 resize-none backdrop-blur-sm"
            rows={3}
            value={learned}
            onChange={(e) => setLearned(e.target.value)}
            placeholder="What conceptual understanding did you gain?"
          />
          <textarea 
            className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-[#1db954] focus:ring-1 focus:ring-[#1db954] focus:outline-none transition-all text-white placeholder-gray-500 resize-none backdrop-blur-sm"
            rows={2}
            value={aiFlaws}
            onChange={(e) => setAiFlaws(e.target.value)}
            placeholder="Any AI limitations or errors you spotted?"
          />

          <button 
            onClick={handleSave}
            disabled={!learned.trim() && !aiFlaws.trim()}
            className="w-full bg-gradient-to-r from-[#1db954] to-[#1ed760] hover:shadow-lg text-black font-bold text-sm px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
          >
            Save Reflection
          </button>
        </div>

        {history.length > 0 && (
          <div className="pt-6 border-t border-white/10 space-y-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Journal History</h3>
            <div className="space-y-3 max-h-48 overflow-y-auto custom-scrollbar">
              {history.map((entry) => (
                <div key={entry.id} className="bg-white/5 border border-white/10 p-4 rounded-lg backdrop-blur-sm hover:border-white/20 transition-all">
                  <div className="text-[10px] text-gray-500 mb-2 tracking-wider font-mono">{entry.date} • {entry.time}</div>
                  <div className="space-y-2 text-sm">
                    {entry.learned && (
                      <p className="text-white/90"><span className="text-[#1db954] font-bold mr-2">✓</span>{entry.learned}</p>
                    )}
                    {entry.aiFlaws && (
                      <p className="text-white/90"><span className="text-[#ff6b35] font-bold mr-2">⚠</span>{entry.aiFlaws}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
