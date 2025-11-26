import React, { useState } from 'react';
import { ArrowRight, Plus, Trash2, BookOpen, Settings } from 'lucide-react';

const LinkedListVisualizer = () => {
    const [nodes, setNodes] = useState([10, 20, 30]);
    const [animating, setAnimating] = useState(false);
    const [message, setMessage] = useState("Click 'Append Node' or 'Pop Node'");
    const [speed, setSpeed] = useState(500); // ms delay

    const addNode = async () => {
        if (nodes.length >= 7) return;
        setAnimating(true);
        setMessage("Creating new node...");
        const newVal = Math.floor(Math.random() * 99);

        await new Promise(r => setTimeout(r, speed));
        setNodes([...nodes, newVal]);
        setMessage(`Appended node with value ${newVal}`);

        setTimeout(() => {
            setAnimating(false);
            setMessage("Idle");
        }, speed);
    };

    const removeNode = async () => {
        if (nodes.length === 0) return;
        setAnimating(true);
        setMessage("Locating last node...");

        await new Promise(r => setTimeout(r, speed));
        const removed = nodes[nodes.length - 1];
        setNodes(nodes.slice(0, -1));
        setMessage(`Removed node with value ${removed}`);

        setTimeout(() => {
            setAnimating(false);
            setMessage("Idle");
        }, speed);
    };

    return (
        <div className="flex flex-col gap-6">
            {/* Controls & Info */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                <div className="text-blue-300 font-mono text-sm min-h-[20px] text-center md:text-left">
                    {message}
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Settings className="w-4 h-4 text-slate-400" />
                        <input
                            type="range"
                            min="50"
                            max="1000"
                            step="50"
                            value={1050 - speed} // Invert so right is faster
                            onChange={(e) => setSpeed(1050 - Number(e.target.value))}
                            disabled={animating}
                            className="w-24 md:w-32 accent-blue-500 cursor-pointer"
                        />
                        <span className="text-xs text-slate-500 w-12 text-right">
                            {speed < 200 ? 'Fast' : speed > 600 ? 'Slow' : 'Normal'}
                        </span>
                    </div>
                </div>
            </div>

            <div className="min-h-[250px] bg-slate-900/50 rounded-xl border border-slate-700 p-8 flex flex-wrap items-center justify-start overflow-x-auto">
                {nodes.length === 0 ? (
                    <div className="w-full text-center text-slate-500 italic">Empty List (Head is null)</div>
                ) : (
                    nodes.map((val, idx) => (
                        <div key={idx} className="flex items-center group animate-in fade-in zoom-in duration-300">
                            {/* Node */}
                            <div className="relative">
                                <div className="w-16 h-16 md:w-20 md:h-20 bg-indigo-600 rounded-xl border-2 border-indigo-400 flex items-center justify-center text-white font-bold text-xl shadow-lg z-10 relative">
                                    {val}
                                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-slate-500 font-mono">
                                        {idx === 0 ? 'Head' : ''}
                                    </div>
                                </div>
                                {/* Data/Next label inside node representation for theory */}
                                <div className="absolute bottom-1 right-2 text-[8px] text-indigo-300 font-mono opacity-50">next</div>
                            </div>

                            {/* Pointer Arrow */}
                            {idx !== nodes.length - 1 ? (
                                <div className="w-12 h-1 bg-slate-600 mx-2 relative">
                                    <ArrowRight className="absolute right-[-8px] top-[-10px] text-slate-600 w-6 h-6" />
                                </div>
                            ) : (
                                <div className="flex items-center ml-2 opacity-50">
                                    <div className="w-8 h-1 bg-slate-600"></div>
                                    <div className="ml-2 text-slate-500 font-mono text-sm">NULL</div>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>

            <div className="flex justify-center gap-4">
                <button
                    onClick={addNode}
                    disabled={nodes.length >= 7 || animating}
                    className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-bold text-white transition-colors"
                >
                    <Plus className="w-5 h-5" /> Append Node
                </button>
                <button
                    onClick={removeNode}
                    disabled={nodes.length === 0 || animating}
                    className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-bold text-white transition-colors"
                >
                    <Trash2 className="w-5 h-5" /> Pop Node
                </button>
            </div>

            <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 text-sm text-slate-300">
                <h4 className="font-bold text-white mb-2 flex items-center gap-2"><BookOpen className="w-4 h-4" /> Concept: Pointers</h4>
                <p>
                    Unlike arrays, Linked List nodes are scattered in memory. We connect them using
                    <span className="text-indigo-400 font-mono mx-1">next</span> pointers.
                    Adding a node is <strong>O(1)</strong> if we have the tail pointer, but finding a specific node is <strong>O(n)</strong>.
                </p>
            </div>
        </div>
    );
};

export default LinkedListVisualizer;
