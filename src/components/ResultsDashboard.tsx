'use client';

import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';

const benchmarkData = [
  { name: 'Problem Solving', Traditional: 55, Proposed: 82 },
  { name: 'Critical Thinking', Traditional: 48, Proposed: 79 },
  { name: 'Ethical AI', Traditional: 30, Proposed: 76 },
  { name: 'Metacognition', Traditional: 40, Proposed: 80 },
  { name: 'AI Tool Usage', Traditional: 45, Proposed: 85 },
];

const Counter = ({ value, label }: { value: number, label: string }) => {
  return (
    <div className="bg-white/5 border border-white/10 px-4 py-6 rounded-lg flex flex-col items-center justify-center hover:border-[#e50914] hover:bg-white/10 transition-all backdrop-blur-sm group cursor-pointer">
      <div className="text-4xl font-black bg-gradient-to-r from-[#e50914] to-[#ff6b35] bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">{value}%</div>
      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">{label}</div>
    </div>
  );
};

export default function ResultsDashboard() {
  const [userStats, setUserStats] = useState({ clarity: 0, thinking: 0, detection: 0, completed: 0 });

  useEffect(() => {
    loadUserStats();
  }, []);

  const loadUserStats = () => {
    try {
      const stored = localStorage.getItem('learningResults');
      if (stored) {
        const results = JSON.parse(stored);
        if (results.length > 0) {
          const clarity = Math.round(results.reduce((sum: number, r: any) => sum + r.clarity, 0) / results.length);
          const thinking = Math.round(results.reduce((sum: number, r: any) => sum + r.thinking, 0) / results.length);
          const detection = Math.round(results.reduce((sum: number, r: any) => sum + r.detection, 0) / results.length);
          setUserStats({ clarity, thinking, detection, completed: results.length });
        }
      }
    } catch (e) {}
  };

  // Create interactive data combining benchmark with user results
  const displayData = userStats.completed > 0 
    ? [
        ...benchmarkData,
        { name: 'Your Score', Traditional: 0, Proposed: Math.round((userStats.clarity + userStats.thinking + userStats.detection) / 3) }
      ]
    : benchmarkData;
  return (
    <div className="glass-dark rounded-2xl p-8 shadow-2xl h-full flex flex-col">
      <div className="pb-6 border-b border-white/10 mb-8">
        <div className="flex items-center space-x-2 mb-2">
          <TrendingUp size={20} className="text-[#e50914]" />
          <h2 className="text-xl font-bold tracking-tight text-white">Learning Progress</h2>
        </div>
        <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">
          {userStats.completed > 0 
            ? `${userStats.completed} problems solved • Real-time results` 
            : 'Complete problems to see your results'}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {userStats.completed > 0 ? (
          <>
            <Counter value={userStats.clarity} label="Your Clarity" />
            <Counter value={userStats.thinking} label="Your Thinking" />
            <Counter value={userStats.detection} label="Your Detection" />
            <Counter value={Math.round((userStats.clarity + userStats.thinking + userStats.detection) / 3)} label="Overall Score" />
          </>
        ) : (
          <>
            <Counter value={82} label="Problem Solving" />
            <Counter value={76} label="Ethical AI" />
            <Counter value={80} label="Metacognition" />
            <Counter value={85} label="AI Proficiency" />
          </>
        )}
      </div>

      <div className="flex-1 min-h-[300px] w-full bg-white/5 border border-white/10 rounded-lg p-4 backdrop-blur-sm relative">
        <div className="absolute top-4 left-4 z-10 font-bold text-[10px] text-gray-400 uppercase tracking-widest">
          {userStats.completed > 0 ? 'Your Results vs Benchmarks' : 'Adaptive vs Traditional Performance'}
        </div>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={displayData}
            margin={{ top: 30, right: 20, left: -10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
            <XAxis dataKey="name" stroke="#666" tick={{ fill: '#999', fontSize: 11, fontWeight: 'bold' }} />
            <YAxis stroke="#666" tick={{ fill: '#999', fontSize: 11, fontWeight: 'bold' }} />
            <Tooltip 
              cursor={{ fill: 'rgba(255,255,255,0.05)' }}
              contentStyle={{ 
                backgroundColor: 'rgba(15, 15, 20, 0.95)', 
                border: '1px solid rgba(255,255,255,0.1)', 
                borderRadius: '8px', 
                color: '#fff', 
                fontSize: '12px', 
                fontWeight: 'bold'
              }}
            />
            <Legend wrapperStyle={{ paddingTop: '10px', fontSize: '12px', fontWeight: 'bold' }} />
            <Bar dataKey="Traditional" fill="rgba(255,255,255,0.2)" radius={[4, 4, 0, 0]} name={userStats.completed > 0 ? "Benchmark" : "Traditional Method"} />
            <Bar dataKey="Proposed" fill="url(#colorGrad)" radius={[4, 4, 0, 0]} name={userStats.completed > 0 ? "Your Score" : "Adaptive Framework"} />
            <defs>
              <linearGradient id="colorGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#e50914" stopOpacity={1} />
                <stop offset="95%" stopColor="#ff6b35" stopOpacity={1} />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
