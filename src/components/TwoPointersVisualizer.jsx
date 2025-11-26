import React, { useState } from 'react';
import { Play, RotateCcw, ArrowUp } from 'lucide-react';

const TwoPointersVisualizer = () => {
    const [array] = useState([2, 3, 5, 8, 11, 15]);
    const [target, setTarget] = useState(13);
    const [left, setLeft] = useState(0);
    const [right, setRight] = useState(5); // array.length - 1
    const [message, setMessage] = useState('Start: Left at 0, Right at 5');
    const [found, setFound] = useState(false);
    const [isFinished, setIsFinished] = useState(false);

    const reset = () => {
        setLeft(0);
        setRight(array.length - 1);
        setMessage('Start: Left at 0, Right at 5');
        setFound(false);
        setIsFinished(false);
    };

    const nextStep = () => {
        if (left >= right) {
            setMessage('Pointers met. Target not found.');
            setIsFinished(true);
            return;
        }

        const sum = array[left] + array[right];

        if (sum === target) {
            setMessage(`Found! ${array[left]} + ${array[right]} = ${target}`);
            setFound(true);
            setIsFinished(true);
        } else if (sum < target) {
            setMessage(`Sum ${sum} < ${target}. Move Left pointer right.`);
            setLeft(prev => prev + 1);
        } else {
            setMessage(`Sum ${sum} > ${target}. Move Right pointer left.`);
            setRight(prev => prev - 1);
        }
    };

    return (
        <div className="p-6">
            <div className="flex gap-4 mb-8 items-center">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center gap-4">
                    <label className="text-slate-400 font-bold">Target Sum:</label>
                    <input
                        type="number"
                        value={target}
                        onChange={(e) => {
                            setTarget(parseInt(e.target.value) || 0);
                            reset();
                        }}
                        className="w-16 bg-slate-800 border border-slate-700 rounded px-2 py-1 text-white text-center"
                    />
                </div>
                <button
                    onClick={nextStep}
                    disabled={isFinished}
                    className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white px-6 py-4 rounded-xl font-bold flex items-center gap-2 transition-colors"
                >
                    <Play className="w-5 h-5" /> Next Step
                </button>
                <button
                    onClick={reset}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-4 rounded-xl transition-colors"
                >
                    <RotateCcw className="w-5 h-5" />
                </button>
            </div>

            <div className="mb-8 text-center h-8">
                <p className={`font-medium text-lg ${found ? 'text-green-400' : 'text-slate-300'}`}>
                    {message}
                </p>
            </div>

            <div className="flex justify-center items-end gap-2 min-h-[150px] relative">
                {array.map((val, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2 relative">
                        {/* Left Pointer */}
                        {left === idx && (
                            <div className="absolute -top-10 flex flex-col items-center text-blue-400 animate-bounce">
                                <span className="text-xs font-bold">L</span>
                                <ArrowUp className="w-5 h-5 rotate-180" />
                            </div>
                        )}

                        {/* Right Pointer */}
                        {right === idx && (
                            <div className="absolute -top-10 flex flex-col items-center text-orange-400 animate-bounce">
                                <span className="text-xs font-bold">R</span>
                                <ArrowUp className="w-5 h-5 rotate-180" />
                            </div>
                        )}

                        <div
                            className={`
                w-14 h-14 flex items-center justify-center rounded-lg border-2 text-lg font-bold shadow-lg transition-all duration-300
                ${(left === idx || right === idx) ? 'border-white bg-slate-800' : 'border-slate-700 bg-slate-900 text-slate-500'}
                ${found && (left === idx || right === idx) ? 'bg-green-500/20 border-green-500 text-green-400' : ''}
              `}
                        >
                            {val}
                        </div>
                        <span className="text-xs text-slate-600 font-mono">{idx}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TwoPointersVisualizer;
