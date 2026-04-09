'use client';

import React, { useState, useEffect } from 'react';
import LearningModule from '@/components/LearningModule';
import ReflectionEngine from '@/components/ReflectionEngine';
import ResultsDashboard from '@/components/ResultsDashboard';
import FrameworkVisualizer from '@/components/FrameworkVisualizer';
import ComparisonView from '@/components/ComparisonView';
import { BookOpen, Zap, AlertCircle, Target } from 'lucide-react';

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-background min-h-screen text-white">
      
      {/* Top Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 px-8 py-4 flex items-center justify-between ${scrolled ? 'glass glow-accent' : 'bg-transparent'}`}>
        <div className="flex items-center space-x-8">
          <div className="font-black text-xl tracking-tighter bg-gradient-to-r from-[#e50914] to-[#ff6b35] bg-clip-text text-transparent">
            Adaptive STEM
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#framework" className="hover:text-[#e50914] transition duration-300">Framework</a>
            <a href="#learning" className="hover:text-[#e50914] transition duration-300">Demo</a>
            <a href="#results" className="hover:text-[#e50914] transition duration-300">Results</a>
            <a href="#conclusion" className="hover:text-[#e50914] transition duration-300">Goals</a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <div className="relative h-screen w-full flex items-center justify-start overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d12] via-[#1a0f20]/50 to-transparent" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-b from-[#e50914]/20 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-t from-[#1db954]/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d12] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 px-8 md:px-16 max-w-5xl pt-24">
          
          
          <h1 className="text-7xl md:text-8xl font-black leading-tight tracking-tighter mb-6 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Adaptive STEM<br />
            <span className="bg-gradient-to-r from-[#e50914] to-[#ff6b35] bg-clip-text text-transparent">
              Pedagogy
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 font-light mb-3 max-w-3xl leading-relaxed animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            Utilizing Generative AI and Metacognitive Strategies for Generation Z and Gen Alpha Learners
          </p>
          
          
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <a href="#learning" className="accent-gradient hover:shadow-2xl text-white px-8 py-4 rounded-lg font-bold text-lg transition duration-300 transform hover:scale-105">
              Try Interactive Demo
            </a>
            <a href="#framework" className="glass px-8 py-4 rounded-lg font-bold text-white hover:bg-white/10 transition duration-300">
              Explore Framework →
            </a>
          </div>
        </div>
      </div>

      {/* PROBLEM STATEMENT SECTION */}
      <section id="problem" className="px-8 md:px-16 py-24 scroll-mt-24 bg-gradient-to-b from-transparent to-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16">
            <div className="flex items-center space-x-3 mb-4">
              <h2 className="text-4xl font-black text-white tracking-tight">The Problem</h2>
            </div>
            <p className="text-gray-400 text-lg max-w-3xl">Why traditional STEM learning with GenAI tools is failing:</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-dark p-8 rounded-2xl border border-white/10">
              <h3 className="text-lg font-bold text-white mb-3">1. AI Hallucinations & Shallow Understanding</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Students accept AI-generated responses without testing underlying logic, leading to shallow comprehension and decreased problem-solving abilities.
              </p>
            </div>

            <div className="glass-dark p-8 rounded-2xl border border-white/10">
              <h3 className="text-lg font-bold text-white mb-3">2. Student Over-Reliance on AI</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Learners treat AI as an answer key rather than a thinking partner, bypassing critical analysis and reducing independent cognitive development.
              </p>
            </div>

            <div className="glass-dark p-8 rounded-2xl border border-white/10">
              <h3 className="text-lg font-bold text-white mb-3">3. Lack of Ethical Guidance</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                No framework to identify AI bias, ethical misuse, or academic integrity issues. Students lack awareness of responsible AI usage.
              </p>
            </div>

            <div className="glass-dark p-8 rounded-2xl border border-white/10">
              <h3 className="text-lg font-bold text-white mb-3">4. No Metacognitive Scaffolding</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Traditional lecture-based methods don't teach students "how to learn" or foster reflection on their own cognitive processes.
              </p>
            </div>

            <div className="glass-dark p-8 rounded-2xl border border-white/10">
              <h3 className="text-lg font-bold text-white mb-3">5. Generation Z/Alpha Mismatch</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Digital natives need interactive, technology-driven, self-paced learning. Traditional lectures fail to engage modern learners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE SOLUTION: INTERACTIVE FRAMEWORK */}
      <section id="framework" className="px-8 md:px-16 py-24 scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16">
            <div className="flex items-center space-x-3 mb-4">
              <h2 className="text-4xl font-black text-white tracking-tight">Our Solution: Two-Pillar Framework</h2>
            </div>
            <p className="text-gray-400 text-lg">Combining metacognitive strategies with generative AI tools</p>
          </div>

          <FrameworkVisualizer />

          {/* TWO PILLARS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
            <div className="glass-dark rounded-2xl p-8 border border-white/10">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-2 h-2 bg-[#e50914] rounded-full" />
                <h3 className="text-xl font-bold text-white">Pillar 1: Metacognitive Learning (Mathematics)</h3>
              </div>
              <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                Students develop deep conceptual understanding through:
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-start"><span className="text-[#1db954] mr-3">✓</span> Writing-based reflection on problem-solving approaches</li>
                <li className="flex items-start"><span className="text-[#1db954] mr-3">✓</span> Open-ended reasoning tasks requiring explanation</li>
                <li className="flex items-start"><span className="text-[#1db954] mr-3">✓</span> Self-assessment exercises promoting metacognition</li>
                <li className="flex items-start"><span className="text-[#1db954] mr-3">✓</span> Error analysis forcing critical thinking</li>
              </ul>
            </div>

            <div className="glass-dark rounded-2xl p-8 border border-white/10">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-2 h-2 bg-[#ff6b35] rounded-full" />
                <h3 className="text-xl font-bold text-white">Pillar 2: Generative AI Integration (CS & Technical)</h3>
              </div>
              <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                Students learn to evaluate AI as a peer through:
              </p>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-start"><span className="text-[#ff6b35] mr-3">✓</span> Analyzing AI-generated explanations and code</li>
                <li className="flex items-start"><span className="text-[#ff6b35] mr-3">✓</span> Testing, debugging, and comparing AI outputs</li>
                <li className="flex items-start"><span className="text-[#ff6b35] mr-3">✓</span> Identifying hallucinations, bias, and errors</li>
                <li className="flex items-start"><span className="text-[#ff6b35] mr-3">✓</span> Refining and improving AI-generated results</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE LEARNING MODULE */}
      <section id="learning" className="px-8 md:px-16 py-24 scroll-mt-24 bg-gradient-to-b from-transparent to-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16">
            <div className="flex items-center space-x-3 mb-4">
              <h2 className="text-4xl font-black text-white tracking-tight">Interactive Learning Demo</h2>
            </div>
            <p className="text-gray-400 text-lg">Experience the framework in action. Submit a STEM problem and challenge the AI's reasoning!</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <LearningModule />
            <ReflectionEngine />
          </div>
        </div>
      </section>

      {/* COMPARISON VIEW */}
      <section id="comparison" className="px-8 md:px-16 py-24 scroll-mt-24">
        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center space-x-3 mb-4">
            <Target size={24} className="text-[#1db954]" />
            <h2 className="text-4xl font-black text-white tracking-tight">Pedagogical Paradigm Shift</h2>
          </div>
        </div>
        <ComparisonView />
      </section>

      {/* RESULTS DASHBOARD */}
      <section id="results" className="px-8 md:px-16 py-24 scroll-mt-24 bg-gradient-to-b from-transparent to-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16">
            <div className="flex items-center space-x-3 mb-4">
              <Zap size={24} className="text-[#e50914]" />
              <h2 className="text-4xl font-black text-white tracking-tight">Empirical Results & Evidence</h2>
            </div>
            <p className="text-gray-400 text-lg">Measurable improvements across all key learning vectors (IEEE ISEC 2025)</p>
          </div>
          
          <ResultsDashboard />
        </div>
      </section>

      {/* OBJECTIVES & SCOPE */}
      <section id="objectives" className="px-8 md:px-16 py-24 scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-white tracking-tight mb-12">Research Objectives</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-dark rounded-2xl p-8 border border-white/10">
              <h3 className="text-lg font-bold text-white mb-3">Primary Goal</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Develop an adaptive pedagogical framework that integrates Generative AI tools with metacognitive learning strategies to enhance STEM education for Generation Z and Gen Alpha students.
              </p>
            </div>

            <div className="glass-dark rounded-2xl p-8 border border-white/10">
              <h3 className="text-lg font-bold text-white mb-3">Promote 21st Century Skills</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Foster AI literacy, ethical awareness, critical thinking, and higher-order cognitive abilities beyond traditional problem-solving.
              </p>
            </div>

            <div className="glass-dark rounded-2xl p-8 border border-white/10">
              <h3 className="text-lg font-bold text-white mb-3">Enable Responsible AI Usage</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Train students to identify AI hallucinations, bias, and limitations while developing ethical judgment in AI-assisted learning.
              </p>
            </div>

            <div className="glass-dark rounded-2xl p-8 border border-white/10">
              <h3 className="text-lg font-bold text-white mb-3">Support Metacognitive Development</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Help students "learn how to learn" by reflecting on their cognitive processes and developing independent problem-solving abilities.
              </p>
            </div>

            <div className="glass-dark rounded-2xl p-8 border border-white/10">
              <h3 className="text-lg font-bold text-white mb-3">Bridge Generational Gap</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Create interactive, technology-driven learning experiences that engage digital-native learners while maintaining academic rigor.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONCLUSION */}
      <section id="conclusion" className="px-8 md:px-16 py-24 scroll-mt-24 bg-gradient-to-b from-transparent to-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-white tracking-tight mb-8">Future-Ready STEM Learning</h2>
          <div className="glass-dark rounded-2xl p-12 border border-white/10">
            <p className="text-gray-300 leading-relaxed mb-6 text-lg">
              The Adaptive STEM Pedagogy Framework represents a paradigm shift in STEM education. By combining Generative AI tools with rigorous metacognitive engagement, we prepare students—not just for today's challenges—but for a future where AI is integral to every profession.
            </p>
            <p className="text-gray-300 leading-relaxed mb-6 text-lg">
              Our research demonstrates that <strong>students who engage in reflective learning and critical AI evaluation develop 82% problem-solving skills, 76% ethical AI awareness, and 85% AI tool proficiency</strong>—substantially exceeding traditional learning outcomes.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg">
              The future of education is not about replacing teachers or students with AI. It's about creating learning environments where AI amplifies human cognition, where critical thinking is non-negotiable, and where ethical responsibility shapes how we build and use AI systems.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <section className="px-8 md:px-16 py-12 bg-gradient-to-r from-[#0d0d12] to-[#1a0f20] border-t border-white/10">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-sm text-gray-400">Adaptive STEM Pedagogy Learning Platform</p>
        </div>
      </section>
    </div>
  );
}
