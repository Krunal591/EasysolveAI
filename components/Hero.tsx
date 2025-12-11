import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import VoiceInput from './VoiceInput';
import { Language } from '../types';

interface HeroProps {
  onSolve: (problem: string, language: Language) => void;
  selectedLanguage: Language;
  setLanguage: (lang: Language) => void;
}

const Hero: React.FC<HeroProps> = ({ onSolve, selectedLanguage, setLanguage }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSolve(input, selectedLanguage);
    }
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto pt-10 pb-20 text-center z-10 animate-fade-in">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl -z-10 animate-float"></div>
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-200/30 rounded-full blur-3xl -z-10 animate-float" style={{ animationDelay: '1s' }}></div>

      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-100 shadow-sm mb-8 animate-slide-up">
        <Sparkles size={16} className="text-brand-blue" />
        <span className="text-sm font-medium text-gray-600">AI-Powered Problem Solver v2.0</span>
      </div>

      <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight mb-6 leading-tight animate-slide-up" style={{ animationDelay: '0.1s' }}>
        Solve Any Problem <br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-indigo-600">
          Instantly with AI
        </span>
      </h1>

      <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
        Convert complex problems into simple step-by-step guides, documents, and templates in seconds.
      </p>

      {/* Input Area */}
      <div className="max-w-2xl mx-auto relative animate-slide-up" style={{ animationDelay: '0.3s' }}>
        <form onSubmit={handleSubmit} className="relative z-20">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative flex items-center bg-white rounded-2xl shadow-xl">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your problem... (e.g., 'How to write a rent agreement for my shop?')"
                className="w-full p-6 pr-24 rounded-2xl border-0 focus:ring-0 text-lg text-gray-700 placeholder-gray-400 resize-none h-20 outline-none"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
              />
              <VoiceInput 
                onTranscript={(text) => setInput(text)} 
                language={selectedLanguage}
              />
            </div>
          </div>

          <div className="flex items-center justify-between mt-6 px-2">
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500 font-medium">Output Language:</span>
              <select 
                value={selectedLanguage}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-brand-blue focus:border-brand-blue block p-2 outline-none cursor-pointer"
              >
                {Object.values(Language).map(lang => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
            </div>

            <button 
              type="submit"
              disabled={!input.trim()}
              className="group flex items-center gap-2 bg-brand-blue hover:bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
            >
              Solve My Problem
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </form>
      </div>

      {/* Feature Pills */}
      <div className="mt-16 flex flex-wrap justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
        {['Generate PDFs', 'Draft Emails', 'Legal Agreements', 'Step-by-Step Guides', 'Local Languages'].map((feature, i) => (
          <span key={i} className="px-4 py-2 bg-white border border-gray-100 rounded-full text-sm font-medium text-gray-500 shadow-sm hover:border-blue-200 transition-colors cursor-default">
            {feature}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Hero;