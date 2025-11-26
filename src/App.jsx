import React, { useState } from 'react';
import {
  BookOpen,
  Code,
  ChevronRight,
  Menu,
  CheckCircle,
  Clock,
  Database,
  Lightbulb,
  Zap
} from 'lucide-react';
import { MODULES } from './data/topics';
import Sidebar from './components/Sidebar';
import CodeBlock from './components/CodeBlock';
import BubbleSortVisualizer from './components/BubbleSortVisualizer';
import BinarySearchVisualizer from './components/BinarySearchVisualizer';
import LinearSearchVisualizer from './components/LinearSearchVisualizer';
import LinkedListVisualizer from './components/LinkedListVisualizer';
import MathsVisualizer from './components/MathsVisualizer';
import ArrayVisualizer from './components/ArrayVisualizer';
import RecursionVisualizer from './components/RecursionVisualizer';
import HashingVisualizer from './components/HashingVisualizer';
import TwoPointersVisualizer from './components/TwoPointersVisualizer';
import SlidingWindowVisualizer from './components/SlidingWindowVisualizer';
import PrefixSumVisualizer from './components/PrefixSumVisualizer';

const App = () => {
  // Default to the first topic of the first module
  const [activeTopic, setActiveTopic] = useState(MODULES[0].topics[0]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [codeLang, setCodeLang] = useState('java');

  const renderContent = () => {
    if (activeTopic.type === 'static') {
      return (
        <div className="max-w-3xl mx-auto mt-10 text-center animate-in slide-in-from-bottom-5 duration-500">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 w-20 h-20 rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-xl shadow-blue-900/30">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            {activeTopic.content.title}
          </h1>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed">
            {activeTopic.content.description}
          </p>
          <div className="grid md:grid-cols-3 gap-6 text-left">
            {activeTopic.content.points.map((pt, i) => (
              <div key={i} className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl backdrop-blur-sm">
                <CheckCircle className="text-green-400 w-8 h-8 mb-4" />
                <p className="text-slate-200 font-medium">{pt}</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => setActiveTopic(MODULES[1].topics[0])}
            className="mt-12 px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors flex items-center gap-2 mx-auto"
          >
            Start Learning <ChevronRight />
          </button>
        </div>
      );
    }

    return (
      <div className="max-w-6xl mx-auto animate-in fade-in duration-500 pb-20">
        {/* Header Section */}
        <div className="mb-10">
          <h2 className="text-4xl font-bold text-white mb-4 flex items-center gap-3">
            {activeTopic.title}
          </h2>
          <p className="text-xl text-slate-400 leading-relaxed max-w-3xl">
            {activeTopic.theory.introduction}
          </p>
        </div>

        {/* Theory Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Why It Matters */}
          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl">
            <h3 className="text-lg font-bold text-blue-400 mb-3 flex items-center gap-2">
              <Lightbulb className="w-5 h-5" /> Why It Matters
            </h3>
            <p className="text-slate-300 leading-relaxed">
              {activeTopic.theory.whyItMatters}
            </p>
          </div>

          {/* Complexity Analysis */}
          {activeTopic.theory.complexityAnalysis && (
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl">
              <h3 className="text-lg font-bold text-orange-400 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5" /> Complexity Analysis
              </h3>
              <div className="space-y-3">
                {activeTopic.theory.complexityAnalysis.time.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm border-b border-slate-800 pb-2 last:border-0">
                    <span className="text-slate-400">{item.case}</span>
                    <div className="text-right">
                      <span className="font-mono font-bold text-slate-200 block">{item.value}</span>
                      <span className="text-xs text-slate-500">{item.note}</span>
                    </div>
                  </div>
                ))}
                <div className="flex justify-between items-center text-sm pt-2 mt-2 border-t border-slate-700">
                  <span className="text-slate-400 flex items-center gap-1"><Database className="w-3 h-3" /> Space</span>
                  <span className="font-mono font-bold text-blue-300">{activeTopic.theory.complexityAnalysis.space}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Approaches */}
        {activeTopic.theory.approaches && (
          <div className="mb-12">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-400" /> Approaches
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {activeTopic.theory.approaches.map((approach, idx) => (
                <div key={idx} className="bg-slate-800/30 border border-slate-700 p-5 rounded-lg">
                  <h4 className="font-bold text-slate-200 mb-2">{approach.name}</h4>
                  <p className="text-sm text-slate-400">{approach.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Visualizer Section */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-purple-400" /> Visualization
          </h3>
          <div className="bg-slate-950 rounded-2xl border border-slate-800 p-2 md:p-8 shadow-2xl">
            {activeTopic.id === 'bubble-sort' && <BubbleSortVisualizer />}
            {activeTopic.id === 'binary-search' && <BinarySearchVisualizer />}
            {activeTopic.id === 'linear-search' && <LinearSearchVisualizer />}
            {activeTopic.id === 'linked-list' && <LinkedListVisualizer />}
            {activeTopic.id.startsWith('maths-') && <MathsVisualizer topicId={activeTopic.id} />}
            {activeTopic.id === 'arrays-intro' && <ArrayVisualizer />}
            {activeTopic.id === 'recursion' && <RecursionVisualizer />}
            {activeTopic.id === 'hashing' && <HashingVisualizer />}
            {activeTopic.id === 'two-pointers' && <TwoPointersVisualizer />}
            {activeTopic.id === 'sliding-window' && <SlidingWindowVisualizer />}
            {activeTopic.id === 'prefix-sum' && <PrefixSumVisualizer />}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Code Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Code className="w-5 h-5 text-blue-400" /> Implementation
              </h3>
              <div className="flex bg-slate-800 rounded-lg p-1">
                <button
                  onClick={() => setCodeLang('java')}
                  className={`px-3 py-1 rounded text-xs font-bold transition-all ${codeLang === 'java' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                >
                  Java
                </button>
                <button
                  onClick={() => setCodeLang('python')}
                  className={`px-3 py-1 rounded text-xs font-bold transition-all ${codeLang === 'python' ? 'bg-yellow-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                >
                  Python
                </button>
              </div>
            </div>
            <CodeBlock code={activeTopic.code[codeLang]} language={codeLang} />
          </div>

          {/* LeetCode & Resources */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" /> Practice Problems
            </h3>
            <div className="space-y-3">
              {activeTopic.leetcode.map((problem) => (
                <div key={problem.id} className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700 p-4 rounded-lg transition-colors flex justify-between items-center group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-slate-500">#{problem.id}</span>
                    <span className="text-slate-200 font-medium group-hover:text-blue-400 transition-colors">{problem.title}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded font-bold border ${problem.difficulty === 'Easy' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                    problem.difficulty === 'Medium' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                      'bg-red-500/10 text-red-400 border-red-500/20'
                    }`}>
                    {problem.difficulty}
                  </span>
                </div>
              ))}
            </div>

            {activeTopic.cheatSheet && (
              <div className="mt-8 bg-gradient-to-br from-indigo-900/20 to-blue-900/20 border border-indigo-500/20 p-6 rounded-xl">
                <h4 className="font-bold text-indigo-300 mb-2">Cheat Sheet</h4>
                <pre className="text-sm text-slate-300 font-mono whitespace-pre-wrap bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
                  {activeTopic.cheatSheet}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      <div className="flex h-screen overflow-hidden">
        {/* Mobile Menu Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-20 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <Sidebar
          activeTopic={activeTopic}
          setActiveTopic={setActiveTopic}
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
        />

        {/* Main Content */}
        <div className="flex-1 flex flex-col h-full overflow-hidden relative">
          {/* Mobile Header */}
          <header className="md:hidden flex items-center p-4 border-b border-slate-800 bg-slate-950">
            <button onClick={() => setSidebarOpen(true)} className="text-slate-400 hover:text-white">
              <Menu />
            </button>
            <span className="ml-4 font-bold text-lg text-blue-400">AlgoMastery Pro</span>
          </header>

          <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
            {renderContent()}

            <footer className="mt-20 pt-8 border-t border-slate-800 text-center text-slate-600 text-sm">
              <p>Built for Engineers by Engineers.</p>
              <p className="mt-2">Keep the streak alive. DSA is a marathon, not a sprint.</p>
            </footer>
          </main>
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #020617;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #334155;
        }
      `}</style>
    </div>
  );
};

export default App;