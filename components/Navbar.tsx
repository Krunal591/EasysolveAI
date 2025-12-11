import React from 'react';
import { Sparkles, LayoutGrid, Home, Github } from 'lucide-react';
import { ViewMode } from '../types';

interface NavbarProps {
  currentView: ViewMode;
  setView: (view: ViewMode) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  return (
    <nav className="sticky top-0 z-50 w-full glass-card border-b border-gray-200/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setView('HOME')}
          >
            <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
              <Sparkles size={18} fill="currentColor" />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-800">
              EasySolve<span className="text-brand-blue">AI</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => setView('HOME')}
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${currentView === 'HOME' ? 'text-brand-blue' : 'text-gray-600 hover:text-brand-blue'}`}
            >
              <Home size={18} />
              Home
            </button>
            <button 
              onClick={() => setView('DASHBOARD')}
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${currentView === 'DASHBOARD' ? 'text-brand-blue' : 'text-gray-600 hover:text-brand-blue'}`}
            >
              <LayoutGrid size={18} />
              Dashboard
            </button>
          </div>

          {/* Mobile Menu Button (simplified for this demo) */}
          <div className="md:hidden">
            <button 
              onClick={() => setView(currentView === 'HOME' ? 'DASHBOARD' : 'HOME')}
              className="p-2 text-gray-600"
            >
               {currentView === 'HOME' ? <LayoutGrid /> : <Home />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;