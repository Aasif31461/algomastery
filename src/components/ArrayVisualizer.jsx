import React, { useState } from 'react';
import { Plus, Trash2, Search, ArrowRight } from 'lucide-react';

const ArrayVisualizer = () => {
    const [array, setArray] = useState([10, 20, 30, 40, 50]);
    const [inputValue, setInputValue] = useState('');
    const [accessIndex, setAccessIndex] = useState('');
    const [message, setMessage] = useState('Array initialized with 5 elements.');
    const [highlightIndex, setHighlightIndex] = useState(null);

    const handleAdd = () => {
        if (!inputValue) {
            setMessage('Please enter a value to add.');
            return;
        }
        const newValue = parseInt(inputValue);
        if (isNaN(newValue)) {
            setMessage('Please enter a valid number.');
            return;
        }

        setArray([...array, newValue]);
        setInputValue('');
        setMessage(`Added ${newValue} to the end. New size: ${array.length + 1}`);
        setHighlightIndex(array.length);
        setTimeout(() => setHighlightIndex(null), 1000);
    };

    const handleRemove = () => {
        if (array.length === 0) {
            setMessage('Array is empty. Cannot remove.');
            return;
        }
        const removed = array[array.length - 1];
        setArray(array.slice(0, -1));
        setMessage(`Removed last element (${removed}). New size: ${array.length - 1}`);
    };

    const handleAccess = () => {
        if (accessIndex === '') return;
        const idx = parseInt(accessIndex);
        if (idx < 0 || idx >= array.length) {
            setMessage(`Index ${idx} is out of bounds! Valid range: 0 to ${array.length - 1}`);
            setHighlightIndex(null);
        } else {
            setMessage(`Element at index ${idx} is ${array[idx]}. Access time: O(1)`);
            setHighlightIndex(idx);
            setTimeout(() => setHighlightIndex(null), 1500);
        }
    };

    return (
        <div className="p-6">
            {/* Controls */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col gap-2">
                    <label className="text-sm text-slate-400 font-bold">Add Element</label>
                    <div className="flex gap-2">
                        <input
                            type="number"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Value"
                            className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                        />
                        <button
                            onClick={handleAdd}
                            className="bg-blue-600 hover:bg-blue-500 text-white p-2 rounded transition-colors"
                        >
                            <Plus className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col gap-2">
                    <label className="text-sm text-slate-400 font-bold">Remove Last</label>
                    <button
                        onClick={handleRemove}
                        className="w-full bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-600/30 p-2 rounded transition-colors flex items-center justify-center gap-2 h-full"
                    >
                        <Trash2 className="w-5 h-5" /> Remove
                    </button>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col gap-2">
                    <label className="text-sm text-slate-400 font-bold">Access Index</label>
                    <div className="flex gap-2">
                        <input
                            type="number"
                            value={accessIndex}
                            onChange={(e) => setAccessIndex(e.target.value)}
                            placeholder="Index"
                            className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                        />
                        <button
                            onClick={handleAccess}
                            className="bg-green-600 hover:bg-green-500 text-white p-2 rounded transition-colors"
                        >
                            <Search className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Message Area */}
            <div className="mb-8 text-center h-8">
                <p className="text-slate-300 font-medium animate-pulse">{message}</p>
            </div>

            {/* Visualization */}
            <div className="flex flex-wrap justify-center items-end gap-2 min-h-[100px]">
                {array.map((val, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2 group">
                        <span className="text-xs text-slate-500 font-mono mb-1 group-hover:text-blue-400 transition-colors">
                            {idx}
                        </span>
                        <div
                            className={`
                w-14 h-14 flex items-center justify-center rounded-lg border-2 text-lg font-bold shadow-lg transition-all duration-300
                ${highlightIndex === idx
                                    ? 'bg-blue-500 border-blue-400 text-white scale-110 shadow-blue-500/50'
                                    : 'bg-slate-800 border-slate-700 text-slate-200 hover:border-blue-500/50'}
              `}
                        >
                            {val}
                        </div>
                        <div className="h-1 w-1 rounded-full bg-slate-700 group-hover:bg-blue-500 transition-colors"></div>
                    </div>
                ))}
                {array.length === 0 && (
                    <div className="text-slate-500 italic">Empty Array</div>
                )}
            </div>

            {/* Memory Representation Hint */}
            <div className="mt-12 pt-8 border-t border-slate-800">
                <h4 className="text-sm font-bold text-slate-400 mb-4 flex items-center gap-2">
                    <ArrowRight className="w-4 h-4" /> Memory View (Contiguous)
                </h4>
                <div className="flex overflow-x-auto pb-4 custom-scrollbar">
                    <div className="flex bg-slate-900/50 p-2 rounded border border-slate-800">
                        {array.map((val, idx) => (
                            <div key={idx} className="border-r border-slate-700 last:border-0 px-4 py-2 text-center min-w-[60px]">
                                <div className="text-xs text-slate-600 mb-1">0x{1000 + idx * 4}</div>
                                <div className="font-mono text-slate-300">{val}</div>
                            </div>
                        ))}
                        {array.length === 0 && <div className="px-4 py-2 text-slate-600 italic">Null</div>}
                    </div>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                    *In memory, array elements are stored next to each other, allowing O(1) access using the formula:
                    <code className="bg-slate-800 px-1 rounded ml-1">Address = Base + (Index * Size)</code>
                </p>
            </div>
        </div>
    );
};

export default ArrayVisualizer;
