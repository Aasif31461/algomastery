import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, ArrowDown } from 'lucide-react';

const RecursionVisualizer = () => {
    const [n, setN] = useState(5);
    const [stack, setStack] = useState([]);
    const [isRunning, setIsRunning] = useState(false);
    const [result, setResult] = useState(null);

    const runFactorial = async () => {
        setIsRunning(true);
        setStack([]);
        setResult(null);

        // Simulate recursion
        await recursiveStep(n);

        setIsRunning(false);
    };

    const recursiveStep = async (currentN) => {
        // Push to stack
        setStack(prev => [...prev, { n: currentN, status: 'calling' }]);
        await new Promise(r => setTimeout(r, 1000));

        let res;
        if (currentN <= 1) {
            res = 1;
        } else {
            res = await recursiveStep(currentN - 1);
            res = res * currentN;
        }

        // Update stack frame with result (popping simulation)
        setStack(prev => {
            const newStack = [...prev];
            const index = newStack.findIndex(frame => frame.n === currentN && frame.status === 'calling');
            if (index !== -1) {
                newStack[index] = { ...newStack[index], status: 'returning', result: res };
            }
            return newStack;
        });
        await new Promise(r => setTimeout(r, 1000));

        // Remove from stack after a delay to show the return value
        if (currentN === n) {
            setResult(res);
        } else {
            setStack(prev => prev.filter(frame => frame.n !== currentN));
        }

        return res;
    };

    const reset = () => {
        setStack([]);
        setResult(null);
        setIsRunning(false);
    };

    return (
        <div className="p-6">
            <div className="flex gap-4 mb-8 items-center">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center gap-4">
                    <label className="text-slate-400 font-bold">Calculate Factorial of:</label>
                    <input
                        type="number"
                        min="1"
                        max="7"
                        value={n}
                        onChange={(e) => setN(Math.min(7, Math.max(1, parseInt(e.target.value) || 1)))}
                        className="w-16 bg-slate-800 border border-slate-700 rounded px-2 py-1 text-white text-center"
                        disabled={isRunning}
                    />
                </div>
                <button
                    onClick={runFactorial}
                    disabled={isRunning}
                    className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white px-6 py-4 rounded-xl font-bold flex items-center gap-2 transition-colors"
                >
                    <Play className="w-5 h-5" /> Start Recursion
                </button>
                <button
                    onClick={reset}
                    disabled={isRunning}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-4 rounded-xl transition-colors"
                >
                    <RotateCcw className="w-5 h-5" />
                </button>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Code View */}
                <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-sm">
                    <h3 className="text-slate-400 mb-4 font-bold">Code Execution</h3>
                    <pre className="text-slate-300">
                        {`function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}`}
                    </pre>
                    {result !== null && (
                        <div className="mt-4 p-3 bg-green-900/20 border border-green-500/30 rounded text-green-400 font-bold">
                            Result: {result}
                        </div>
                    )}
                </div>

                {/* Stack Visualization */}
                <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 min-h-[400px] flex flex-col justify-end relative">
                    <h3 className="absolute top-4 left-4 text-slate-400 font-bold flex items-center gap-2">
                        Call Stack <span className="text-xs font-normal bg-slate-800 px-2 py-0.5 rounded">LIFO</span>
                    </h3>

                    <div className="flex flex-col-reverse gap-2 w-full max-w-xs mx-auto">
                        {stack.map((frame, idx) => (
                            <div
                                key={frame.n}
                                className={`
                            p-4 rounded-lg border-2 transition-all duration-500 transform
                            ${frame.status === 'calling'
                                        ? 'bg-blue-900/20 border-blue-500 text-blue-100 translate-y-0 opacity-100'
                                        : 'bg-green-900/20 border-green-500 text-green-100 translate-y-0 opacity-100'}
                        `}
                            >
                                <div className="flex justify-between items-center">
                                    <span className="font-mono font-bold">factorial({frame.n})</span>
                                    {frame.status === 'returning' && (
                                        <span className="text-xs bg-green-500/20 px-2 py-1 rounded text-green-300">
                                            Returns {frame.result}
                                        </span>
                                    )}
                                </div>
                                {frame.status === 'calling' && (
                                    <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                                        <ArrowDown className="w-3 h-3" /> Calling factorial({frame.n - 1})...
                                    </div>
                                )}
                            </div>
                        ))}
                        {stack.length === 0 && !result && (
                            <div className="text-center text-slate-600 italic py-10">Stack is empty</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecursionVisualizer;
