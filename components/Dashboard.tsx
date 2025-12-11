import React from 'react';
import { HistoryItem } from '../types';
import { Clock, ArrowRight, FileText } from 'lucide-react';

interface DashboardProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ history, onSelect }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Your History</h2>
      
      {history.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
          <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Clock size={32} className="text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No solutions yet</h3>
          <p className="text-gray-500">Start solving problems to build your history.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((item) => (
            <div 
              key={item.id}
              onClick={() => onSelect(item)}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all cursor-pointer group flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 bg-brand-light text-brand-blue text-xs font-semibold rounded-full">
                  {item.language}
                </span>
                <span className="text-xs text-gray-400">
                  {new Date(item.date).toLocaleDateString()}
                </span>
              </div>
              
              <h3 className="font-semibold text-gray-800 text-lg mb-2 line-clamp-2 group-hover:text-brand-blue transition-colors">
                {item.problem}
              </h3>
              
              <p className="text-gray-500 text-sm line-clamp-3 mb-6 flex-grow">
                {item.solution.summary}
              </p>
              
              <div className="pt-4 border-t border-gray-50 flex items-center justify-between mt-auto">
                <div className="flex gap-2">
                    {item.solution.template && <FileText size={16} className="text-gray-400" />}
                </div>
                <div className="flex items-center text-brand-blue text-sm font-medium">
                  View Solution <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;