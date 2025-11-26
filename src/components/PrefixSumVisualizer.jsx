import React, { useState } from 'react';
import { Play, RotateCcw, Calculator } from 'lucide-react';

const PrefixSumVisualizer = () => {
    const [array] = useState([3, 1, 4, 2, 5]);
    const [prefixSum, setPrefixSum] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(-1);
    const [message, setMessage] = useState('Click Next to build Prefix Sum Array');
    const [isFinished, setIsFinished] = useState(false);

    const reset = () => {
        setPrefixSum([]);
        setCurrentIndex(-1);
        setMessage('Click Next to build Prefix Sum Array');
        setIsFinished(false);
    };

    const nextStep = () => {
        if (currentIndex >= array.length - 1) {
            setMessage('Prefix Sum Array Complete!');
            setIsFinished(true);
            return;
        }

        const idx = currentIndex + 1;
        const prevSum = idx === 0 ? 0 : prefixSum[idx - 1];
        const currentVal = array[idx];
        const newSum = prevSum + currentVal;

        setPrefixSum(prev => [...prev, newSum]);
        setCurrentIndex(idx);

        if (idx === 0) {
            setMessage(`Index 0: Sum is just arr[0] = ${newSum}`);
        } else {
            setMessage(`Index ${idx}: Prefix[${idx - 1}] (${prevSum}) + Arr[${idx}] (${currentVal}) = ${newSum}`);
        }
    };

    return (
        <div className="p-6">
            <div className="flex gap-4 mb-8 items-center">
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

            <div className="space-y-8">
                {/* Input Array */}
                <div className="flex items-center gap-4">
                    <div className="w-24 text-right text-slate-400 font-bold">Input Array</div>
                    <div className="flex gap-2">
                        {array.map((val, idx) => (
                            <div key={idx} className={`
                        w-12 h-12 flex items-center justify-center rounded border-2 font-bold transition-all
                        ${currentIndex === idx ? 'bg-blue-900/50 border-blue-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-500'}
                    `}>
                                {val}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Prefix Sum Array */}
                <div className="flex items-center gap-4">
                    <div className="w-24 text-right text-green-400 font-bold">Prefix Sum</div>
                    <div className="flex gap-2">
                        {array.map((_, idx) => (
                            <div key={idx} className={`
                        w-12 h-12 flex items-center justify-center rounded border-2 font-bold transition-all
                        ${idx < prefixSum.length ? 'bg-green-900/20 border-green-500 text-green-400 scale-100 opacity-100' : 'bg-slate-900/50 border-slate-800 opacity-30 scale-90'}
                    `}>
                                {prefixSum[idx]}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {isFinished && (
                <div className="mt-8 p-4 bg-slate-900 rounded-xl border border-slate-800">
                    <h4 className="text-slate-300 font-bold mb-2 flex items-center gap-2">
                        <Calculator className="w-4 h-4" /> Range Sum Query
                    </h4>
                    <p className="text-sm text-slate-400">
                        To find sum of range [L, R], use formula: <br />
                        <code className="text-green-400">Sum(L, R) = Prefix[R] - Prefix[L-1]</code>
                    </p>
                </div>
            )}
        </div>
    );
};

export default PrefixSumVisualizer;
