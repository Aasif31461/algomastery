import React, { useState } from 'react';
import { Plus, Search, Trash2, ArrowRight } from 'lucide-react';

const HashingVisualizer = () => {
    const TABLE_SIZE = 7;
    const [table, setTable] = useState(Array(TABLE_SIZE).fill(null).map(() => []));
    const [inputValue, setInputValue] = useState('');
    const [message, setMessage] = useState('Hash Table initialized. Size: 7');
    const [highlightIndex, setHighlightIndex] = useState(null);

    const hashFunction = (key) => {
        // Simple string hash
        let hash = 0;
        const str = String(key);
        for (let i = 0; i < str.length; i++) {
            hash = (hash + str.charCodeAt(i)) % TABLE_SIZE;
        }
        return hash;
    };

    const handleInsert = () => {
        if (!inputValue) return;
        const index = hashFunction(inputValue);

        setTable(prev => {
            const newTable = [...prev];
            // Check duplicate
            if (!newTable[index].includes(inputValue)) {
                newTable[index] = [...newTable[index], inputValue];
                setMessage(`Inserted "${inputValue}" at index ${index} (Hash: ${index})`);
            } else {
                setMessage(`"${inputValue}" already exists at index ${index}`);
            }
            return newTable;
        });

        setHighlightIndex(index);
        setTimeout(() => setHighlightIndex(null), 1500);
        setInputValue('');
    };

    const handleRemove = () => {
        if (!inputValue) return;
        const index = hashFunction(inputValue);

        setTable(prev => {
            const newTable = [...prev];
            if (newTable[index].includes(inputValue)) {
                newTable[index] = newTable[index].filter(item => item !== inputValue);
                setMessage(`Removed "${inputValue}" from index ${index}`);
            } else {
                setMessage(`"${inputValue}" not found.`);
            }
            return newTable;
        });

        setHighlightIndex(index);
        setTimeout(() => setHighlightIndex(null), 1500);
        setInputValue('');
    };

    return (
        <div className="p-6">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                    <h3 className="text-slate-400 font-bold mb-4">Operations</h3>
                    <div className="flex gap-2 mb-4">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Enter string key..."
                            className="flex-1 bg-slate-800 border border-slate-700 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            onClick={handleInsert}
                            className="bg-blue-600 hover:bg-blue-500 text-white p-2 rounded transition-colors flex items-center justify-center gap-2"
                        >
                            <Plus className="w-4 h-4" /> Insert
                        </button>
                        <button
                            onClick={handleRemove}
                            className="bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-600/30 p-2 rounded transition-colors flex items-center justify-center gap-2"
                        >
                            <Trash2 className="w-4 h-4" /> Remove
                        </button>
                    </div>
                    <div className="mt-4 p-3 bg-slate-800/50 rounded text-sm text-slate-300">
                        {message}
                    </div>
                </div>

                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                    <h3 className="text-slate-400 font-bold mb-4">Hash Function</h3>
                    <div className="font-mono text-sm text-slate-300 bg-slate-950 p-4 rounded border border-slate-800">
                        {`index = (sum(charCodes)) % ${TABLE_SIZE}`}
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                        We use a simple modulo hash function. Collisions are handled using <strong>Chaining</strong> (Linked List).
                    </p>
                </div>
            </div>

            <div className="space-y-2">
                {table.map((bucket, idx) => (
                    <div
                        key={idx}
                        className={`flex items-center gap-4 p-2 rounded transition-colors ${highlightIndex === idx ? 'bg-blue-900/20' : ''}`}
                    >
                        <div className={`
                    w-12 h-12 flex items-center justify-center rounded-lg border-2 font-bold text-lg
                    ${highlightIndex === idx ? 'border-blue-500 text-blue-400 bg-slate-800' : 'border-slate-700 text-slate-500 bg-slate-900'}
                `}>
                            {idx}
                        </div>

                        <div className="flex-1 flex items-center gap-2 overflow-x-auto custom-scrollbar py-2">
                            {bucket.length === 0 ? (
                                <span className="text-slate-600 text-sm italic">Empty</span>
                            ) : (
                                bucket.map((item, itemIdx) => (
                                    <div key={itemIdx} className="flex items-center animate-in slide-in-from-left-2 duration-300">
                                        {itemIdx > 0 && <ArrowRight className="w-4 h-4 text-slate-600 mx-1" />}
                                        <div className="bg-indigo-600 text-white px-3 py-1.5 rounded-md text-sm font-medium shadow-lg shadow-indigo-900/20">
                                            {item}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HashingVisualizer;
