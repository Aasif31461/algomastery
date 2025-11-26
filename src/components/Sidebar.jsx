import React, { useState } from 'react';
import { Cpu, Menu, ChevronDown, ChevronRight } from 'lucide-react';
import { MODULES } from '../data/topics';

const Sidebar = ({ activeTopic, setActiveTopic, isOpen, setIsOpen }) => {
    // Initialize with all modules expanded by default
    const [expandedModules, setExpandedModules] = useState(
        MODULES.reduce((acc, module) => ({ ...acc, [module.id]: true }), {})
    );

    const toggleModule = (moduleId) => {
        setExpandedModules(prev => ({
            ...prev,
            [moduleId]: !prev[moduleId]
        }));
    };

    return (
        <div className={`fixed inset-y-0 left-0 z-30 w-72 bg-slate-900 border-r border-slate-700 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 flex flex-col`}>
            <div className="p-6 border-b border-slate-700 flex justify-between items-center bg-slate-950">
                <div className="flex items-center gap-2 font-bold text-xl text-blue-400">
                    <Cpu />
                    <span>AlgoMastery Pro</span>
                </div>
                <button onClick={() => setIsOpen(false)} className="md:hidden text-slate-400">
                    <Menu />
                </button>
            </div>
            <nav className="p-4 space-y-2 overflow-y-auto flex-1 custom-scrollbar">
                {MODULES.map((module) => (
                    <div key={module.id} className="mb-2">
                        <button
                            onClick={() => toggleModule(module.id)}
                            className="w-full flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 px-2 py-2 hover:bg-slate-800/50 rounded transition-colors"
                        >
                            <span className="flex items-center gap-2">{module.title}</span>
                            {expandedModules[module.id] ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        </button>

                        {expandedModules[module.id] && (
                            <div className="space-y-1 animate-in slide-in-from-top-2 duration-200">
                                {module.topics.map((topic) => (
                                    <button
                                        key={topic.id}
                                        onClick={() => { setActiveTopic(topic); setIsOpen(false); }}
                                        className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 text-sm ${activeTopic.id === topic.id
                                            ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20 shadow-sm'
                                            : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                                            }`}
                                    >
                                        {topic.icon}
                                        <span className="font-medium">{topic.title}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </nav>
        </div>
    );
};

export default Sidebar;
