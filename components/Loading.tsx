import React from 'react';
import { Sparkles } from 'lucide-react';

const Loading: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
      <div className="relative">
        <div className="w-20 h-20 bg-brand-blue/10 rounded-full flex items-center justify-center animate-ping absolute"></div>
        <div className="w-20 h-20 bg-brand-blue rounded-full flex items-center justify-center text-white relative shadow-xl shadow-blue-500/40 animate-bounce">
          <Sparkles size={32} />
        </div>
      </div>
      <h3 className="mt-8 text-2xl font-bold text-gray-800">Thinking...</h3>
      <p className="text-gray-500 mt-2">Analyzing your problem & finding the best solution</p>
      
      <div className="mt-8 w-64 h-2 bg-gray-200 rounded-full overflow-hidden">
        <div className="h-full bg-brand-blue animate-[loading_1.5s_ease-in-out_infinite] w-1/2 rounded-full"></div>
      </div>
      
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};

export default Loading;