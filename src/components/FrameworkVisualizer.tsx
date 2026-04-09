'use client';

import React, { useState } from 'react';
import { Zap } from 'lucide-react';

const steps = [
  {
    id: 'learners',
    title: 'Learners',
    description: 'Digital natives (Gen Z & Alpha) accustomed to interactive, technology-driven learning. They initiate the process by asking questions or requesting solutions.'
  },
  {
    id: 'ai-tools',
    title: 'AI Tools',
    description: 'Integration of advanced LLMs like ChatGPT and GitHub Copilot to assist with coding, explanations, and dynamic problem-solving.'
  },
  {
    id: 'metacognition',
    title: 'Metacognition',
    description: 'Students analyze their own thinking, explain processes logically, and construct deep conceptual understanding rather than rote learning.'
  },
  {
    id: 'ethics',
    title: 'Ethics & Integrity',
    description: 'Active training to detect AI hallucinations, identify bias, and evaluate output rigorously ensuring academic integrity.'
  },
  {
    id: 'outcomes',
    title: 'Future Skills',
    description: 'Students emerge with 82% problem-solving and 85% AI proficiency gains, ready for an AI-centric world.'
  }
];

export default function FrameworkVisualizer() {
  const [activeStep, setActiveStep] = useState<string | null>(null);

  return (
    <div className="glass-dark rounded-2xl p-8 relative overflow-hidden group shadow-2xl">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#1db954] to-[#1ed760] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Visual Timeline */}
      <div className="relative py-12">
        <div className="absolute top-1/2 left-0 right-0 h-px bg-white/10 -translate-y-1/2 z-0" />
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div 
                className={`cursor-pointer px-4 flex flex-col items-center justify-center transition-all duration-300 ${
                  activeStep === step.id ? 'scale-110' : 'hover:scale-105 opacity-60 hover:opacity-100'
                } text-center`}
                onMouseEnter={() => setActiveStep(step.id)}
                onMouseLeave={() => setActiveStep(null)}
              >
                <div className={`w-4 h-4 rounded-full mb-4 z-10 transition-all ${activeStep === step.id ? 'bg-gradient-to-r from-[#e50914] to-[#ff6b35] shadow-lg scale-125' : 'bg-white/20 hover:bg-white/30'}`} />
                <span className={`text-sm font-semibold transition-all ${activeStep === step.id ? 'font-bold text-white' : 'font-medium text-gray-400'}`}>{step.title}</span>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block w-12 h-px bg-white/10" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Info Panel */}
      <div className="min-h-[120px] mt-8 pt-8 border-t border-white/10 px-4">
        {activeStep ? (
          <div className="animate-fade-in-up">
            <div className="flex items-center space-x-2 mb-3">
              <Zap size={16} className="text-[#1db954]" />
              <h3 className="font-bold text-white text-lg">{steps.find(s => s.id === activeStep)?.title}</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              {steps.find(s => s.id === activeStep)?.description}
            </p>
          </div>
        ) : (
          <p className="text-sm text-gray-500 text-center italic">Hover over the blocks above to learn about each stage →</p>
        )}
      </div>
    </div>
  );
}
