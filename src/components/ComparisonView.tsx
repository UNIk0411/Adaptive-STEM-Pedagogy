import React from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

export default function ComparisonView() {
  return (
    <div className="glass-dark rounded-2xl overflow-hidden shadow-2xl h-full">
      <div className="p-8 h-full flex flex-col">
        <h3 className="text-xl font-black text-white tracking-tight mb-8">Pedagogical Philosophy</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
          {/* Traditional */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2 pb-4 border-b border-white/10">
              <XCircle size={20} className="text-red-400" />
              <h4 className="text-sm font-bold text-gray-300 uppercase tracking-widest">Traditional Method</h4>
            </div>
            <ul className="space-y-6">
              <li>
                <strong className="text-white block mb-2 text-sm">Passive Instruction</strong>
                <p className="text-gray-400 text-xs leading-relaxed">Lecture-based teaching where instructors present facts without fostering genuine interaction or critical engagement.</p>
              </li>
              <li>
                <strong className="text-white block mb-2 text-sm">Memorization Focus</strong>
                <p className="text-gray-400 text-xs leading-relaxed">Emphasizes rote learning and procedural accuracy, missing deeper structural understanding and conceptual depth.</p>
              </li>
              <li>
                <strong className="text-white block mb-2 text-sm">AI as a Shortcut</strong>
                <p className="text-gray-400 text-xs leading-relaxed">Students use GenAI purely for final answers, bypassing the critical thinking process entirely.</p>
              </li>
              <li>
                <strong className="text-white block mb-2 text-sm">Blind Acceptance</strong>
                <p className="text-gray-400 text-xs leading-relaxed">No framework to evaluate AI output critically, resulting in blind trust in potentially flawed or biased responses.</p>
              </li>
            </ul>
          </div>

          {/* Adaptive */}
          <div className="space-y-6 bg-gradient-to-br from-white/5 to-white/2 p-6 rounded-xl border border-white/10">
            <div className="flex items-center space-x-2 pb-4 border-b border-white/10">
              <CheckCircle size={20} className="text-[#1db954]" />
              <h4 className="text-sm font-bold text-white uppercase tracking-widest">Adaptive Framework</h4>
            </div>
            <ul className="space-y-6">
              <li>
                <strong className="text-white block mb-2 text-sm">Interactive Learning</strong>
                <p className="text-gray-300 text-xs leading-relaxed">Students actively explain, evaluate AI systematically, and rewrite logic conceptually. Learning becomes a dialogue.</p>
              </li>
              <li>
                <strong className="text-white block mb-2 text-sm">Reasoning Over Results</strong>
                <p className="text-gray-300 text-xs leading-relaxed">Re-trains the brain to emphasize "how to learn," strengthening cross-domain conceptual depth and transfer learning.</p>
              </li>
              <li>
                <strong className="text-white block mb-2 text-sm">Ethical AI Integration</strong>
                <p className="text-gray-300 text-xs leading-relaxed">Active training to identify algorithmic bias, detect hallucinations, and flag academic integrity concerns in real-time.</p>
              </li>
              <li>
                <strong className="text-white block mb-2 text-sm">AI as a Peer</strong>
                <p className="text-gray-300 text-xs leading-relaxed">Treats AI as a colleague whose logic must be rigorously evaluated, not a trusted oracle. Fosters healthy skepticism.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
