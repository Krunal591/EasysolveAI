import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Loading from './components/Loading';
import SolutionView from './components/SolutionView';
import Dashboard from './components/Dashboard';
import { solveProblem } from './services/geminiService';
import { Language, SolutionData, ViewMode, HistoryItem } from './types';

function App() {
  const [view, setView] = useState<ViewMode>('HOME');
  const [loading, setLoading] = useState(false);
  const [currentProblem, setCurrentProblem] = useState('');
  const [currentSolution, setCurrentSolution] = useState<SolutionData | null>(null);
  const [language, setLanguage] = useState<Language>(Language.ENGLISH);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('easysolve_history');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const handleSolve = async (problem: string, selectedLang: Language, isSimpleMode = false) => {
    setLoading(true);
    setView('SOLUTION');
    setCurrentProblem(problem);
    
    try {
      const result = await solveProblem(problem, selectedLang, isSimpleMode);
      setCurrentSolution(result);
      
      // Save to history
      const newHistoryItem: HistoryItem = {
        id: Date.now().toString(),
        problem,
        solution: result,
        date: Date.now(),
        language: selectedLang
      };
      
      const updatedHistory = [newHistoryItem, ...history];
      setHistory(updatedHistory);
      localStorage.setItem('easysolve_history', JSON.stringify(updatedHistory));
      
    } catch (error) {
      console.error(error);
      alert("Failed to solve problem. Please check your API key or internet connection.");
      setView('HOME');
    } finally {
      setLoading(false);
    }
  };

  const handleGeneratePDF = () => {
    if (!currentSolution) return;
    
    const { jsPDF } = (window as any).jspdf;
    const doc = new jsPDF();
    
    const margin = 20;
    let yPos = 20;

    // Header
    doc.setFontSize(22);
    doc.setTextColor(75, 139, 255); // Brand Blue
    doc.text("EasySolve AI Solution", margin, yPos);
    yPos += 15;

    // Problem
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Problem: ${currentProblem}`, margin, yPos);
    yPos += 10;

    doc.setDrawColor(200);
    doc.line(margin, yPos, 190, yPos);
    yPos += 15;

    // Summary
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text("Summary", margin, yPos);
    yPos += 8;
    doc.setFontSize(11);
    doc.setTextColor(80);
    const summaryLines = doc.splitTextToSize(currentSolution.summary, 170);
    doc.text(summaryLines, margin, yPos);
    yPos += (summaryLines.length * 6) + 10;

    // Steps
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text("Step-by-Step Guide", margin, yPos);
    yPos += 10;
    
    currentSolution.steps.forEach((step, index) => {
        if (yPos > 270) {
            doc.addPage();
            yPos = 20;
        }
        doc.setFontSize(12);
        doc.setTextColor(0);
        doc.text(`${index + 1}. ${step.title}`, margin, yPos);
        yPos += 6;
        
        doc.setFontSize(11);
        doc.setTextColor(80);
        const descLines = doc.splitTextToSize(step.description, 170);
        doc.text(descLines, margin + 5, yPos);
        yPos += (descLines.length * 6) + 6;
    });

    // Template if exists
    if (currentSolution.template) {
        doc.addPage();
        yPos = 20;
        doc.setFontSize(14);
        doc.setTextColor(0);
        doc.text(`${currentSolution.templateType || 'Document'} Template`, margin, yPos);
        yPos += 10;
        
        doc.setFont("courier", "normal");
        doc.setFontSize(10);
        const templateLines = doc.splitTextToSize(currentSolution.template, 170);
        doc.text(templateLines, margin, yPos);
    }

    doc.save("EasySolve_Solution.pdf");
  };

  const handleSelectHistory = (item: HistoryItem) => {
    setCurrentProblem(item.problem);
    setCurrentSolution(item.solution);
    setLanguage(item.language);
    setView('SOLUTION');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800">
      <Navbar currentView={view} setView={setView} />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {view === 'HOME' && (
          <Hero 
            onSolve={handleSolve} 
            selectedLanguage={language}
            setLanguage={setLanguage}
          />
        )}

        {view === 'DASHBOARD' && (
          <Dashboard history={history} onSelect={handleSelectHistory} />
        )}

        {view === 'SOLUTION' && (
          loading ? (
            <Loading />
          ) : currentSolution ? (
            <SolutionView 
              solution={currentSolution}
              language={language}
              onGeneratePDF={handleGeneratePDF}
              onTranslate={(lang) => handleSolve(currentProblem, lang)}
              onSimplify={() => handleSolve(currentProblem, language, true)}
            />
          ) : (
             <div className="text-center mt-20">Something went wrong.</div>
          )
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto py-8 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-gray-500 text-sm">
                &copy; 2024 EasySolve AI. Powered by Gemini 2.0.
            </p>
        </div>
      </footer>
    </div>
  );
}

export default App;