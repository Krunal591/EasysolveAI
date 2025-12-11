import React, { useState } from 'react';
import { SolutionData, Language, Step } from '../types';
import { 
  Download, 
  Volume2, 
  Languages, 
  CheckCircle2, 
  Wrench, 
  FileText, 
  ArrowRight,
  Zap,
  // Fix: Added missing Sparkles import
  Sparkles
} from 'lucide-react';

interface SolutionViewProps {
  solution: SolutionData;
  language: Language;
  onGeneratePDF: () => void;
  onTranslate: (lang: Language) => void;
  onSimplify: () => void;
}

const SolutionView: React.FC<SolutionViewProps> = ({ 
  solution, 
  language, 
  onGeneratePDF, 
  onTranslate,
  onSimplify
}) => {
  const [activeTab, setActiveTab] = useState<'steps' | 'template'>('steps');
  const [speaking, setSpeaking] = useState(false);

  const speakText = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const textToSpeak = `${solution.summary}. ${solution.steps.map(s => s.description).join('. ')}`;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    
    // Attempt to set voice based on language
    if (language === Language.HINDI) utterance.lang = 'hi-IN';
    else if (language === Language.GUJARATI) utterance.lang = 'gu-IN';
    else utterance.lang = 'en-US';

    utterance.onend = () => setSpeaking(false);
    
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="w-full max-w-4xl mx-auto pb-20 animate-slide-up">
      
      {/* Header Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Your Solution</h2>
          <p className="text-gray-500">Ready to solve this?</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button 
            onClick={onGeneratePDF}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:shadow-md transition-all text-sm font-medium text-gray-700"
          >
            <Download size={16} /> PDF
          </button>
          
          <div className="relative group">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:shadow-md transition-all text-sm font-medium text-gray-700">
              <Languages size={16} /> Translate
            </button>
            <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-xl shadow-xl border border-gray-100 p-2 hidden group-hover:block z-20">
              {Object.values(Language).map((lang) => (
                <button
                  key={lang}
                  onClick={() => onTranslate(lang)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-brand-light ${language === lang ? 'text-brand-blue font-semibold' : 'text-gray-600'}`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={speakText}
            className={`flex items-center gap-2 px-4 py-2 border rounded-xl transition-all text-sm font-medium ${speaking ? 'bg-red-50 border-red-200 text-red-600' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'}`}
          >
            <Volume2 size={16} className={speaking ? 'animate-pulse' : ''} /> {speaking ? 'Stop' : 'Listen'}
          </button>

          <button 
            onClick={onSimplify}
            className="flex items-center gap-2 px-4 py-2 bg-brand-blue text-white rounded-xl hover:bg-blue-600 shadow-lg shadow-blue-500/30 transition-all text-sm font-medium"
          >
            <Zap size={16} /> Simplify
          </button>
        </div>
      </div>

      {/* Summary Card */}
      <div className="glass-card p-6 rounded-2xl mb-8 shadow-sm border-l-4 border-brand-blue">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <Sparkles size={18} className="text-brand-blue" />
          Quick Summary
        </h3>
        <p className="text-gray-600 leading-relaxed text-lg">
          {solution.summary}
        </p>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left: Steps & Content */}
        <div className="flex-1">
          {/* Tabs if Template exists */}
          {solution.template && (
            <div className="flex gap-4 mb-6 border-b border-gray-200 pb-1">
              <button 
                onClick={() => setActiveTab('steps')}
                className={`pb-2 px-2 text-sm font-semibold transition-all ${activeTab === 'steps' ? 'text-brand-blue border-b-2 border-brand-blue' : 'text-gray-400 hover:text-gray-600'}`}
              >
                Step-by-Step
              </button>
              <button 
                onClick={() => setActiveTab('template')}
                className={`pb-2 px-2 text-sm font-semibold transition-all ${activeTab === 'template' ? 'text-brand-blue border-b-2 border-brand-blue' : 'text-gray-400 hover:text-gray-600'}`}
              >
                Generated Document
              </button>
            </div>
          )}

          {activeTab === 'steps' ? (
            <div className="space-y-4">
              {solution.steps.map((step, index) => (
                <div key={index} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-brand-light text-brand-blue font-bold flex items-center justify-center shrink-0 mt-1">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 text-lg mb-1 group-hover:text-brand-blue transition-colors">
                        {step.title}
                      </h4>
                      <p className="text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm font-mono text-sm text-gray-700 whitespace-pre-wrap relative">
              <div className="absolute top-4 right-4 bg-gray-100 px-3 py-1 rounded-full text-xs font-semibold text-gray-500 uppercase">
                {solution.templateType || 'Document'}
              </div>
              {solution.template}
            </div>
          )}
        </div>

        {/* Right: Tools & Resources */}
        <div className="lg:w-80 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Wrench size={18} className="text-gray-500" />
              Tools Needed
            </h3>
            <ul className="space-y-3">
              {solution.tools.map((tool, idx) => (
                <li key={idx} className="flex items-center gap-3 text-gray-600 text-sm">
                  <CheckCircle2 size={16} className="text-green-500 shrink-0" />
                  {tool}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-brand-blue to-blue-600 p-6 rounded-2xl text-white shadow-lg shadow-blue-500/20">
            <h3 className="font-semibold mb-2">Need a pro version?</h3>
            <p className="text-blue-100 text-sm mb-4">Get expert human review for legal or medical issues.</p>
            <button className="w-full py-2 bg-white/20 backdrop-blur-sm rounded-lg text-sm font-medium hover:bg-white/30 transition-colors">
              Find Expert
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SolutionView;