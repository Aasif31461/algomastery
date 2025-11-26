import React, { useState } from 'react';
import { Play, RotateCcw, Maximize } from 'lucide-react';

const SlidingWindowVisualizer = () => {
    const [array] = useState([2, 1, 5, 1, 3, 2]);
    const [k, setK] = useState(3);
    const [left, setLeft] = useState(0);
    const [maxSum, setMaxSum] = useState(0);
    const [currentSum, setCurrentSum] = useState(0);
    const [step, setStep] = useState(0); // 0: Init, 1: Slide
    const [message, setMessage] = useState('Find max sum of subarray of size K');
    const [isFinished, setIsFinished] = useState(false);

    const reset = () => {
        setLeft(0);
        setMaxSum(0);
        setCurrentSum(0);
        setStep(0);
        setMessage('Find max sum of subarray of size K');
        setIsFinished(false);
    };

    const nextStep = () => {
        if (step === 0) {
            // Initial window
            let sum = 0;
            for (let i = 0; i < k; i++) sum += array[i];
            setCurrentSum(sum);
            setMaxSum(sum);
            setMessage(`Initial Window [0...${k - 1}]. Sum: ${sum}. Max: ${sum}`);
            setStep(1);
        } else {
            // Slide
            if (left + k >= array.length) {
                setMessage(`Finished! Max Sum is ${maxSum}`);
                setIsFinished(true);
                return;
            }

            const removeVal = array[left];
            const addVal = array[left + k];
            const newSum = currentSum - removeVal + addVal;

            setCurrentSum(newSum);
            setMaxSum(Math.max(maxSum, newSum));
            setLeft(prev => prev + 1);
            setMessage(`Slide: -${removeVal} +${addVal}. New Sum: ${newSum}. Max: ${Math.max(maxSum, newSum)}`);
        }
    };

    return (
        <div className="p-6">
            <div className="flex gap-4 mb-8 items-center">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center gap-4">
                    <label className="text-slate-400 font-bold">Window Size (K):</label>
                    <input
                        type="number"
                        min="1"
                        max="5"
                        value={k}
                        onChange={(e) => {
                            setK(Math.min(5, Math.max(1, parseInt(e.target.value) || 1)));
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
                <p className="font-medium text-lg text-slate-300">{message}</p>
            </div>

            <div className="flex justify-center items-center gap-2 min-h-[150px]">
                {array.map((val, idx) => {
                    const isInWindow = idx >= left && idx < left + k;
                    return (
                        <div key={idx} className="flex flex-col items-center gap-2">
                            <div
                                className={`
                        w-14 h-14 flex items-center justify-center rounded-lg border-2 text-lg font-bold shadow-lg transition-all duration-300
                        ${isInWindow
                                        ? 'bg-blue-600 border-blue-400 text-white scale-110 z-10'
                                        : 'bg-slate-900 border-slate-700 text-slate-500 opacity-50'}
                    `}
                            >
                                {val}
                            </div>
                            <span className="text-xs text-slate-600 font-mono">{idx}</span>
                        </div>
                    );
                })}
            </div>

            <div className="mt-8 flex justify-center gap-8">
                <div className="bg-slate-900 px-6 py-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-sm block">Current Sum</span>
                    <span className="text-2xl font-bold text-white">{currentSum}</span>
                </div>
                <div className="bg-slate-900 px-6 py-3 rounded-xl border border-slate-800">
                    <span className="text-slate-400 text-sm block">Max Sum</span>
                    <span className="text-2xl font-bold text-green-400">{maxSum}</span>
                </div>
            </div>
        </div>
    );
};

export default SlidingWindowVisualizer;
