import React, { useState, useEffect } from 'react';
import { Search, RotateCcw, Settings } from 'lucide-react';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const BinarySearchVisualizer = () => {
    const [arr, setArr] = useState([]);
    const [target, setTarget] = useState(null);
    const [low, setLow] = useState(-1);
    const [high, setHigh] = useState(-1);
    const [mid, setMid] = useState(-1);
    const [found, setFound] = useState(false);
    const [message, setMessage] = useState("Click 'Search' to start");
    const [isSearching, setIsSearching] = useState(false);
    const [speed, setSpeed] = useState(1000); // ms delay

    useEffect(() => {
        reset();
    }, []);

    const reset = () => {
        // Create sorted array
        const newArr = Array.from({ length: 15 }, () => Math.floor(Math.random() * 99) + 1).sort((a, b) => a - b);
        setArr(newArr);
        // Pick a random target from the array to ensure we usually find it, or sometimes pick random
        const randomTarget = Math.random() > 0.3 ? newArr[Math.floor(Math.random() * newArr.length)] : Math.floor(Math.random() * 100);
        setTarget(randomTarget);
        setLow(-1);
        setHigh(-1);
        setMid(-1);
        setFound(false);
        setMessage(`Target: ${randomTarget}`);
        setIsSearching(false);
    };

    const search = async () => {
        setIsSearching(true);
        let l = 0;
        let r = arr.length - 1;
        setLow(l);
        setHigh(r);

        while (l <= r) {
            const m = Math.floor(l + (r - l) / 2);
            setMid(m);
            setLow(l);
            setHigh(r);

            setMessage(`Checking middle index ${m} (Value: ${arr[m]})`);
            await sleep(speed);

            if (arr[m] === target) {
                setFound(true);
                setMessage(`Found ${target} at index ${m}!`);
                setIsSearching(false);
                return;
            }

            if (arr[m] < target) {
                setMessage(`${arr[m]} is less than ${target}, looking right...`);
                l = m + 1;
            } else {
                setMessage(`${arr[m]} is greater than ${target}, looking left...`);
                r = m - 1;
            }
            await sleep(speed);
        }

        setFound(false);
        setMessage(`${target} not found in the array.`);
        setIsSearching(false);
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
                            disabled={isSearching}
                            className="w-24 md:w-32 accent-blue-500 cursor-pointer"
                        />
                        <span className="text-xs text-slate-500 w-12 text-right">
                            {speed < 200 ? 'Fast' : speed > 600 ? 'Slow' : 'Normal'}
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center p-4 bg-slate-900/50 rounded-xl border border-slate-700 min-h-[200px]">
                <div className="flex flex-wrap justify-center gap-2">
                    {arr.map((val, idx) => {
                        let statusClass = "bg-slate-700 text-slate-400"; // default (out of range)

                        // Logic for visual states
                        if (low !== -1 && high !== -1) {
                            if (idx >= low && idx <= high) statusClass = "bg-slate-600 text-slate-200"; // In search range
                        }
                        if (idx === mid) statusClass = "bg-orange-500 text-white scale-110 shadow-lg shadow-orange-500/50 z-10";
                        if (found && idx === mid) statusClass = "bg-green-500 text-white scale-110 shadow-lg shadow-green-500/50 z-10";

                        return (
                            <div
                                key={idx}
                                className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-lg font-bold transition-all duration-500 ${statusClass}`}
                            >
                                {val}
                            </div>
                        );
                    })}
                </div>
                <div className="mt-4 flex gap-4 text-xs font-mono text-slate-500">
                    <div className="flex items-center gap-1"><div className="w-3 h-3 bg-slate-600 rounded"></div> Active Range</div>
                    <div className="flex items-center gap-1"><div className="w-3 h-3 bg-orange-500 rounded"></div> Midpoint</div>
                    <div className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded"></div> Found</div>
                </div>
            </div>

            <div className="flex gap-4 justify-center">
                <button
                    onClick={search}
                    disabled={isSearching}
                    className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-lg font-bold text-white transition-colors"
                >
                    {isSearching ? <span className="animate-pulse">Searching...</span> : <><Search className="w-4 h-4" /> Start Search</>}
                </button>
                <button
                    onClick={reset}
                    disabled={isSearching}
                    className="flex items-center gap-2 px-6 py-2 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 rounded-lg font-bold text-white transition-colors"
                >
                    <RotateCcw className="w-4 h-4" /> New Target
                </button>
            </div>
        </div>
    );
};

export default BinarySearchVisualizer;
