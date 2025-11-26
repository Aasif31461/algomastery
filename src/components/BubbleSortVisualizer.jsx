import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Settings } from 'lucide-react';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const BubbleSortVisualizer = () => {
    const [arr, setArr] = useState([]);
    const [isSorting, setIsSorting] = useState(false);
    const [comparing, setComparing] = useState([]);
    const [sorted, setSorted] = useState([]);
    const [message, setMessage] = useState("Click 'Start Sort' to begin");
    const [speed, setSpeed] = useState(300); // ms delay
    const stopRef = useRef(false);

    useEffect(() => {
        resetArray();
    }, []);

    const resetArray = () => {
        stopRef.current = true;
        setIsSorting(false);
        setComparing([]);
        setSorted([]);
        setMessage("Click 'Start Sort' to begin");
        const newArr = Array.from({ length: 15 }, () => Math.floor(Math.random() * 90) + 10);
        setArr(newArr);
    };

    const sort = async () => {
        stopRef.current = false;
        setIsSorting(true);
        let tempArr = [...arr];
        let n = tempArr.length;

        for (let i = 0; i < n - 1; i++) {
            if (stopRef.current) break;
            for (let j = 0; j < n - i - 1; j++) {
                if (stopRef.current) break;

                setComparing([j, j + 1]);
                setMessage(`Comparing ${tempArr[j]} and ${tempArr[j + 1]}`);
                await sleep(speed);

                if (tempArr[j] > tempArr[j + 1]) {
                    setMessage(`${tempArr[j]} > ${tempArr[j + 1]}, swapping...`);
                    let temp = tempArr[j];
                    tempArr[j] = tempArr[j + 1];
                    tempArr[j + 1] = temp;
                    setArr([...tempArr]);
                    await sleep(speed);
                }
            }
            setSorted(prev => [...prev, n - i - 1]);
            setMessage(`${tempArr[n - i - 1]} is now in its sorted position`);
        }
        setSorted(prev => [...prev, 0]);
        setComparing([]);
        setMessage("Sorting Complete!");
        setIsSorting(false);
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
                            max="500"
                            step="50"
                            value={550 - speed} // Invert so right is faster
                            onChange={(e) => setSpeed(550 - Number(e.target.value))}
                            disabled={isSorting}
                            className="w-24 md:w-32 accent-blue-500 cursor-pointer"
                        />
                        <span className="text-xs text-slate-500 w-12 text-right">
                            {speed < 150 ? 'Fast' : speed > 350 ? 'Slow' : 'Normal'}
                        </span>
                    </div>
                </div>
            </div>

            <div className="h-64 bg-slate-900/50 rounded-xl border border-slate-700 flex items-end justify-center gap-2 p-4 md:gap-4 relative overflow-hidden">
                {arr.map((val, idx) => (
                    <div
                        key={idx}
                        className={`w-4 md:w-8 rounded-t-md transition-all duration-300 flex items-end justify-center text-xs font-bold pb-1
              ${comparing.includes(idx) ? 'bg-orange-500 translate-y-[-5px]' : sorted.includes(idx) ? 'bg-green-500' : 'bg-blue-500'}
            `}
                        style={{ height: `${val}%` }}
                    >
                        <span className="text-white drop-shadow-md hidden md:block">{val}</span>
                    </div>
                ))}
            </div>

            <div className="flex gap-4 justify-center">
                <button
                    onClick={sort}
                    disabled={isSorting}
                    className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-bold text-white transition-colors"
                >
                    {isSorting ? <span className="animate-pulse">Sorting...</span> : <><Play className="w-4 h-4" /> Start Sort</>}
                </button>
                <button
                    onClick={resetArray}
                    className="flex items-center gap-2 px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg font-bold text-white transition-colors"
                >
                    <RotateCcw className="w-4 h-4" /> Reset
                </button>
            </div>
        </div>
    );
};

export default BubbleSortVisualizer;
