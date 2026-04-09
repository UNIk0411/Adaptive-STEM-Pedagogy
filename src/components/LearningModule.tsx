'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';

const mockResponses = [
  {
    keywords: ['derivative', 'derivative of', 'calculus', 'differentiate'],
    response: "The derivative of f(x) = x² is f'(x) = 2x.\n\n**Power Rule:** d/dx(x^n) = n·x^(n-1)\n- For x²: bring down 2, reduce power by 1\n- f'(x) = 2·x^(2-1) = 2x\n\n**Meaning:** At x=3, the slope is 6 (rate of change = 6).",
    ethicalIssues: ["⚠ Domain check: Real-valued functions only?", "⚠ Edge cases: What about x=0 or discontinuities?"]
  },
  {
    keywords: ['python', 'sort', 'code'],
    response: "```python\nmy_list = [3, 1, 4]\nsorted_list = sorted(my_list)  # [1, 3, 4]\n```\nPython uses Timsort: O(n log n). Note: `sorted()` returns NEW list, `.sort()` modifies in-place!",
    ethicalIssues: ["⚠ Common mistake: .sort() vs sorted() behave differently!", "⚠ Verify: Memory usage for huge lists?"]
  },
  {
    keywords: ['newtons second law', 'f=ma', 'force'],
    response: "**F = ma** where F is NET force.\n\nExample: 5 kg mass, 20 N force\n→ a = 20/5 = 4 m/s²\n\nBut if friction = 5 N:\nF_net = 20 - 5 = 15 N\n→ a = 15/5 = 3 m/s²",
    ethicalIssues: ["⚠ Missing: What about variable mass (rockets)?", "⚠ Vectors: F and a have DIRECTION, not just magnitude!"]
  },
  {
    keywords: ['for loop', 'while loop', 'loop'],
    response: "**For Loop:** Fixed cycle count\n```python\nfor i in range(5):\n    print(i)  # 0,1,2,3,4\n```\n**While Loop:** Conditional exit\n```python\nwhile count < 5:\n    count += 1\n```",
    ethicalIssues: ["⚠ Risk: Infinite loops if condition never false!", "⚠ Off-by-one errors: Common mistake!"]
  },
  {
    keywords: ['machine learning', 'ai', 'neural network'],
    response: "**Supervised vs Unsupervised:**\n- Supervised: Learn from labeled data (housing prices)\n- Unsupervised: Find patterns (customer segments)\n- Reinforcement: Learn from rewards\n\n**Neural Nets:** Layers of interconnected neurons.",
    ethicalIssues: ["⚠ Oversimplified! Real ML implementation is complex.", "⚠ Bias WARNING: Training data bias → model bias (never objective!)"]
  }
];

interface Result {
  id: string;
  problem: string;
  clarity: number;
  thinking: number;
  detection: number;
  timestamp: number;
  bonus: boolean;
}

export default function LearningModule() {
  const [mode, setMode] = useState<'start' | 'learning' | 'results'>('start');
  const [problem, setProblem] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentResponse, setCurrentResponse] = useState<any>(null);
  const [metacognitiveAnswers, setMetacognitiveAnswers] = useState({ explain: '', errors: '', rewrite: '' });
  const [evaluation, setEvaluation] = useState<any>(null);
  const [results, setResults] = useState<Result[]>([]);
  const [stats, setStats] = useState({ total: 0, avgClarity: 0, avgThinking: 0, avgDetection: 0 });

  useEffect(() => {
    loadResults();
  }, []);

  useEffect(() => {
    calculateStats();
  }, [results]);

  const loadResults = () => {
    try {
      const stored = localStorage.getItem('learningResults');
      if (stored) setResults(JSON.parse(stored));
    } catch (e) {}
  };

  const calculateStats = () => {
    if (results.length === 0) {
      setStats({ total: 0, avgClarity: 0, avgThinking: 0, avgDetection: 0 });
      return;
    }
    const avgClarity = Math.round(results.reduce((sum, r) => sum + r.clarity, 0) / results.length);
    const avgThinking = Math.round(results.reduce((sum, r) => sum + r.thinking, 0) / results.length);
    const avgDetection = Math.round(results.reduce((sum, r) => sum + r.detection, 0) / results.length);
    setStats({ total: results.length, avgClarity, avgThinking, avgDetection });
  };

  const simulateAI = () => {
    if (!problem.trim()) return;
    setIsGenerating(true);
    setEvaluation(null);
    setCurrentResponse(null);
    setMetacognitiveAnswers({ explain: '', errors: '', rewrite: '' });

    setTimeout(() => {
      const lower = problem.toLowerCase();
      let found = mockResponses.find(r => r.keywords.some(k => lower.includes(k)));
      if (!found) {
        found = {
          keywords: [],
          response: "Based on foundational principles, we approach this systematically: (1) Identify core variables, (2) Apply relevant transformations/rules, (3) Verify step-by-step logic.",
          ethicalIssues: ["⚠ Incomplete response: This is too generic. Verify with specific examples.", "⚠ Ask: What assumptions am I making here?"]
        };
      }
      setCurrentResponse(found);
      setIsGenerating(false);
    }, 1200);
  };

  const evaluateThinking = () => {
    const explainLen = metacognitiveAnswers.explain.trim().length;
    const errorsLen = metacognitiveAnswers.errors.trim().length;
    const rewriteLen = metacognitiveAnswers.rewrite.trim().length;

    let clarity = 30;
    if (explainLen > 100) clarity = 85;
    else if (explainLen > 60) clarity = 70;
    else if (explainLen > 30) clarity = 55;
    else if (explainLen > 15) clarity = 40;

    let detection = 20;
    if (errorsLen > 80) detection = 85;
    else if (errorsLen > 50) detection = 70;
    else if (errorsLen > 20) detection = 50;

    let critical = 25;
    if (rewriteLen > 150) critical = 88;
    else if (rewriteLen > 100) critical = 75;
    else if (rewriteLen > 50) critical = 60;

    const aiAwareness = metacognitiveAnswers.errors.toLowerCase().includes('ai ') || 
                        metacognitiveAnswers.errors.toLowerCase().includes('verify');
    if (aiAwareness) detection = Math.min(100, detection + 12);

    const newResult: Result = {
      id: Date.now().toString(),
      problem,
      clarity,
      thinking: critical,
      detection,
      timestamp: Date.now(),
      bonus: aiAwareness
    };

    const updated = [newResult, ...results];
    setResults(updated);
    localStorage.setItem('learningResults', JSON.stringify(updated));

    setEvaluation({
      conceptClarity: clarity,
      criticalThinking: critical,
      errorDetection: detection,
      bonus: aiAwareness
    });
  };

  const resetAll = () => {
    setProblem('');
    setCurrentResponse(null);
    setMetacognitiveAnswers({ explain: '', errors: '', rewrite: '' });
    setEvaluation(null);
    setMode('start');
  };

  const clearHistory = () => {
    setResults([]);
    localStorage.removeItem('learningResults');
  };

  if (mode === 'results') {
    return (
      <div className="glass-dark rounded-2xl overflow-hidden relative shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#e50914] to-[#ff6b35]" />
        <div className="p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Learning Results</h2>
            <button onClick={() => setMode('start')} className="text-gray-400 hover:text-white transition">
              <RotateCcw size={20} />
            </button>
          </div>

          <div className="grid grid-cols-4 gap-3">
            <div className="bg-white/5 p-4 rounded-lg border border-white/10">
              <div className="text-2xl font-black text-[#e50914]">{stats.total}</div>
              <div className="text-xs text-gray-400 uppercase mt-1">Problems Solved</div>
            </div>
            <div className="bg-white/5 p-4 rounded-lg border border-white/10">
              <div className="text-2xl font-black text-[#ff6b35]">{stats.avgClarity}%</div>
              <div className="text-xs text-gray-400 uppercase mt-1">Avg Clarity</div>
            </div>
            <div className="bg-white/5 p-4 rounded-lg border border-white/10">
              <div className="text-2xl font-black text-[#1db954]">{stats.avgThinking}%</div>
              <div className="text-xs text-gray-400 uppercase mt-1">Avg Thinking</div>
            </div>
            <div className="bg-white/5 p-4 rounded-lg border border-white/10">
              <div className="text-2xl font-black text-[#e50914]">{stats.avgDetection}%</div>
              <div className="text-xs text-gray-400 uppercase mt-1">Avg Detection</div>
            </div>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto">
            <h3 className="text-sm font-bold text-gray-300 uppercase">History</h3>
            {results.length === 0 ? (
              <p className="text-gray-500 text-sm">No results yet. Start learning!</p>
            ) : (
              results.map((r) => (
                <div key={r.id} className="bg-white/5 p-3 rounded border border-white/10 flex justify-between items-center text-sm">
                  <span className="text-gray-300 truncate">{r.problem}</span>
                  <div className="flex gap-2">
                    <span className="text-[#e50914]">{r.clarity}%</span>
                    <span className="text-[#1db954]">{r.detection}%</span>
                    {r.bonus && <span className="text-[#1db954] font-bold">+AI</span>}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="flex gap-3">
            <button onClick={() => setMode('learning')} className="flex-1 bg-gradient-to-r from-[#e50914] to-[#ff6b35] hover:shadow-lg text-white font-bold text-sm px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105">
              New Problem
            </button>
            <button onClick={clearHistory} className="flex-1 bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-8 py-3 rounded-lg transition-all">
              Clear History
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'start') {
    return (
      <div className="glass-dark rounded-2xl overflow-hidden relative shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#e50914] to-[#ff6b35]" />
        <div className="p-12 space-y-8 text-center">
          <Sparkles size={48} className="mx-auto text-[#e50914]" />
          <div>
            <h2 className="text-3xl font-bold text-white mb-3">AI Learning Engine</h2>
            <p className="text-gray-400">Challenge AI responses & develop metacognitive skills</p>
          </div>
          <div className="flex gap-4">
            <button onClick={() => setMode('learning')} className="flex-1 bg-gradient-to-r from-[#e50914] to-[#ff6b35] hover:shadow-lg text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105">
              Start Learning
            </button>
            <button onClick={() => setMode('results')} className="flex-1 bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-lg transition-all">
              View Results ({stats.total})
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-dark rounded-2xl overflow-hidden relative shadow-2xl group">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#e50914] to-[#ff6b35]" />
      <div className="p-8 space-y-8">
        
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Sparkles size={18} className="text-[#e50914]" />
            <h2 className="text-lg font-bold text-white tracking-tight">AI Learning Engine</h2>
          </div>
          <button onClick={() => setMode('results')} className="text-xs bg-white/10 hover:bg-white/20 text-gray-300 px-3 py-1 rounded transition">
            Results ({stats.total})
          </button>
        </div>
        <p className="text-sm text-gray-400">Submit a STEM problem and challenge the AI's reasoning</p>

        <div className="space-y-3">
          <input 
            type="text" 
            placeholder="E.g., derivative of x^2, python sort, F=ma, machine learning..."
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#e50914] focus:ring-1 focus:ring-[#e50914] transition-all text-sm backdrop-blur-sm"
            value={problem}
            onChange={e => setProblem(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && simulateAI()}
          />
          <button 
            onClick={simulateAI}
            disabled={isGenerating || !problem.trim()}
            className="w-full bg-gradient-to-r from-[#e50914] to-[#ff6b35] hover:shadow-lg text-white font-bold text-sm px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
          >
            {isGenerating ? (
              <span className="flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                ANALYZING...
              </span>
            ) : 'CONSULT AI'}
          </button>
        </div>

        {currentResponse && (
          <div className="space-y-6 pt-6 border-t border-white/10">
            <div>
              <h3 className="font-bold text-white mb-3 text-sm uppercase text-gray-300">AI Response</h3>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10 backdrop-blur-sm">
                <p className="text-white/90 whitespace-pre-wrap leading-relaxed text-sm">{currentResponse.response}</p>
              </div>
              
              {currentResponse.ethicalIssues.length > 0 && (
                <div className="mt-4 space-y-2">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">⚠ Critical Warnings</p>
                  {currentResponse.ethicalIssues.map((issue: string, idx: number) => (
                    <div key={idx} className="flex items-start text-sm bg-[#ff6b35]/10 border border-[#ff6b35]/20 rounded-lg p-3">
                      <AlertTriangle size={14} className="text-[#ff6b35] mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-xs">{issue}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-4 pt-2">
              <h3 className="text-sm font-bold text-white tracking-tight uppercase text-gray-300">Your Metacognitive Analysis</h3>
              
              <div className="space-y-3">
                <textarea 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-[#e50914] focus:ring-1 focus:ring-[#e50914] focus:outline-none transition-all text-white placeholder-gray-500 resize-none backdrop-blur-sm"
                  rows={2}
                  value={metacognitiveAnswers.explain}
                  onChange={(e) => setMetacognitiveAnswers({...metacognitiveAnswers, explain: e.target.value})}
                  placeholder="Q1: Is this solution correct? Explain your reasoning..."
                />
                <textarea 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-[#e50914] focus:ring-1 focus:ring-[#e50914] focus:outline-none transition-all text-white placeholder-gray-500 resize-none backdrop-blur-sm"
                  rows={2}
                  value={metacognitiveAnswers.errors}
                  onChange={(e) => setMetacognitiveAnswers({...metacognitiveAnswers, errors: e.target.value})}
                  placeholder="Q2: What could be wrong? Edge cases? AI limitations?  "
                />
                <textarea 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-[#e50914] focus:ring-1 focus:ring-[#e50914] focus:outline-none transition-all text-white placeholder-gray-500 resize-none backdrop-blur-sm"
                  rows={3}
                  value={metacognitiveAnswers.rewrite}
                  onChange={(e) => setMetacognitiveAnswers({...metacognitiveAnswers, rewrite: e.target.value})}
                  placeholder="Q3: Express your synthesized understanding in your own words..."
                />

                <button 
                  onClick={evaluateThinking}
                  className="w-full text-white py-3 rounded-lg border border-white/20 hover:border-[#e50914] hover:bg-[#e50914]/10 transition-all text-sm font-bold"
                >
                  Submit & Evaluate
                </button>
              </div>
            </div>

            {evaluation && (
              <div className="pt-6 border-t border-white/10 space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold tracking-tight text-white text-sm uppercase text-gray-300">Assessment</h3>
                  {evaluation.bonus && <span className="text-[#1db954] text-xs font-bold">+AI Awareness Bonus!</span>}
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/5 border border-white/10 p-4 rounded-lg backdrop-blur-sm text-center hover:border-[#e50914] transition-all">
                    <div className="text-3xl font-black bg-gradient-to-r from-[#e50914] to-[#ff6b35] bg-clip-text text-transparent">{evaluation.conceptClarity}%</div>
                    <div className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mt-2">Concept Clarity</div>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-4 rounded-lg backdrop-blur-sm text-center hover:border-[#e50914] transition-all">
                    <div className="text-3xl font-black bg-gradient-to-r from-[#e50914] to-[#ff6b35] bg-clip-text text-transparent">{evaluation.criticalThinking}%</div>
                    <div className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mt-2">Critical Thought</div>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-4 rounded-lg backdrop-blur-sm text-center hover:border-[#e50914] transition-all">
                    <div className="text-3xl font-black bg-gradient-to-r from-[#e50914] to-[#ff6b35] bg-clip-text text-transparent">{evaluation.errorDetection}%</div>
                    <div className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mt-2">Error Detection</div>
                  </div>
                </div>
                <button onClick={resetAll} className="w-full text-white py-2 rounded border border-white/20 hover:bg-white/5 text-sm transition">
                  New Problem
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
