import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Settings, ArrowRight, Check, X } from 'lucide-react';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// --- Sub-Visualizers ---

const CountDigitsVisualizer = ({ speed }) => {
    const [number, setNumber] = useState(0);
    const [currentNumber, setCurrentNumber] = useState(0);
    const [count, setCount] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const stopRef = useRef(false);

    useEffect(() => reset(), []);

    const reset = () => {
        stopRef.current = true;
        const num = Math.floor(Math.random() * 90000) + 1000;
        setNumber(num);
        setCurrentNumber(num);
        setCount(0);
        setIsRunning(false);
    };

    const run = async () => {
        if (isRunning) return;
        setIsRunning(true);
        stopRef.current = false;
        let tempNum = number;
        let tempCount = 0;
        setCurrentNumber(tempNum);
        setCount(0);

        while (tempNum > 0) {
            if (stopRef.current) break;
            await sleep(speed);
            tempNum = Math.floor(tempNum / 10);
            tempCount++;
            setCurrentNumber(tempNum);
            setCount(tempCount);
        }
        setIsRunning(false);
    };

    return (
        <div className="flex flex-col items-center gap-8">
            <div className="text-4xl font-mono font-bold text-white">{currentNumber === 0 && count > 0 ? 0 : currentNumber}</div>
            <div className="text-xl text-blue-400">Digits: {count}</div>
            <Controls run={run} reset={reset} isRunning={isRunning} />
        </div>
    );
};

const ReverseVisualizer = ({ speed, isPalindromeMode = false }) => {
    const [number, setNumber] = useState(0);
    const [currentNumber, setCurrentNumber] = useState(0);
    const [reversed, setReversed] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [result, setResult] = useState(null); // true/false for palindrome
    const stopRef = useRef(false);

    useEffect(() => reset(), []);

    const reset = () => {
        stopRef.current = true;
        const num = Math.floor(Math.random() * 9000) + 1000;
        setNumber(num);
        setCurrentNumber(num);
        setReversed(0);
        setResult(null);
        setIsRunning(false);
    };

    const run = async () => {
        if (isRunning) return;
        setIsRunning(true);
        stopRef.current = false;
        let tempNum = number;
        let tempRev = 0;
        setCurrentNumber(tempNum);
        setReversed(0);
        setResult(null);

        while (tempNum > 0) {
            if (stopRef.current) break;
            await sleep(speed);
            const digit = tempNum % 10;
            tempRev = tempRev * 10 + digit;
            tempNum = Math.floor(tempNum / 10);
            setCurrentNumber(tempNum);
            setReversed(tempRev);
        }

        if (isPalindromeMode) {
            setResult(number === tempRev);
        }
        setIsRunning(false);
    };

    return (
        <div className="flex flex-col items-center gap-8">
            <div className="flex items-center gap-8">
                <div className="flex flex-col items-center">
                    <span className="text-xs text-slate-500 mb-1">Remaining</span>
                    <div className="text-3xl font-mono font-bold text-slate-300">{currentNumber}</div>
                </div>
                <ArrowRight className="text-slate-600" />
                <div className="flex flex-col items-center">
                    <span className="text-xs text-slate-500 mb-1">Reversed</span>
                    <div className="text-3xl font-mono font-bold text-blue-400">{reversed}</div>
                </div>
            </div>
            {isPalindromeMode && result !== null && (
                <div className={`text-lg font-bold ${result ? 'text-green-400' : 'text-red-400'}`}>
                    {result ? 'Is Palindrome!' : 'Not a Palindrome'}
                </div>
            )}
            <Controls run={run} reset={reset} isRunning={isRunning} />
        </div>
    );
};

const GcdLcmVisualizer = ({ speed, mode }) => { // mode: 'gcd' or 'lcm'
    const [a, setA] = useState(0);
    const [b, setB] = useState(0);
    const [currA, setCurrA] = useState(0);
    const [currB, setCurrB] = useState(0);
    const [result, setResult] = useState(null);
    const [isRunning, setIsRunning] = useState(false);
    const stopRef = useRef(false);

    useEffect(() => reset(), []);

    const reset = () => {
        stopRef.current = true;
        const valA = Math.floor(Math.random() * 40) + 10;
        const valB = Math.floor(Math.random() * 40) + 10;
        setA(valA);
        setB(valB);
        setCurrA(valA);
        setCurrB(valB);
        setResult(null);
        setIsRunning(false);
    };

    const run = async () => {
        if (isRunning) return;
        setIsRunning(true);
        stopRef.current = false;
        let tempA = a;
        let tempB = b;
        setCurrA(tempA);
        setCurrB(tempB);

        // GCD Logic
        while (tempB !== 0) {
            if (stopRef.current) break;
            await sleep(speed);
            let remainder = tempA % tempB;
            tempA = tempB;
            tempB = remainder;
            setCurrA(tempA);
            setCurrB(tempB);
        }

        const gcdVal = tempA;
        if (mode === 'gcd') {
            setResult(gcdVal);
        } else {
            setResult((a * b) / gcdVal);
        }
        setIsRunning(false);
    };

    return (
        <div className="flex flex-col items-center gap-8">
            <div className="flex gap-8 text-2xl font-mono">
                <div className="flex flex-col items-center">
                    <span className="text-xs text-slate-500">A</span>
                    <span className="text-white">{currA}</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-xs text-slate-500">B</span>
                    <span className="text-white">{currB}</span>
                </div>
            </div>
            {result !== null && (
                <div className="text-xl text-green-400 font-bold">
                    {mode.toUpperCase()}: {result}
                </div>
            )}
            <Controls run={run} reset={reset} isRunning={isRunning} />
        </div>
    );
};

const PrimeVisualizer = ({ speed, mode }) => { // mode: 'check' or 'factors'
    const [number, setNumber] = useState(0);
    const [divisor, setDivisor] = useState(2);
    const [factors, setFactors] = useState([]);
    const [isPrime, setIsPrime] = useState(null);
    const [isRunning, setIsRunning] = useState(false);
    const stopRef = useRef(false);

    useEffect(() => reset(), []);

    const reset = () => {
        stopRef.current = true;
        const num = Math.floor(Math.random() * 50) + 4;
        setNumber(num);
        setDivisor(2);
        setFactors([]);
        setIsPrime(null);
        setIsRunning(false);
    };

    const run = async () => {
        if (isRunning) return;
        setIsRunning(true);
        stopRef.current = false;
        let n = number;
        setFactors([]);
        setIsPrime(null);

        if (mode === 'check') {
            let prime = true;
            for (let i = 2; i * i <= n; i++) {
                if (stopRef.current) break;
                setDivisor(i);
                await sleep(speed);
                if (n % i === 0) {
                    prime = false;
                    break;
                }
            }
            setIsPrime(prime);
        } else {
            let tempFactors = [];
            let d = 2;
            while (n > 1) {
                if (stopRef.current) break;
                setDivisor(d);
                await sleep(speed);
                if (n % d === 0) {
                    tempFactors.push(d);
                    setFactors([...tempFactors]);
                    n /= d;
                } else {
                    d++;
                }
            }
        }
        setIsRunning(false);
    };

    return (
        <div className="flex flex-col items-center gap-8">
            <div className="text-4xl font-bold text-white">{number}</div>
            <div className="text-slate-400">
                {isRunning ? `Checking divisor: ${divisor}` : 'Ready'}
            </div>
            {mode === 'check' && isPrime !== null && (
                <div className={`text-xl font-bold ${isPrime ? 'text-green-400' : 'text-red-400'}`}>
                    {isPrime ? 'Prime Number' : 'Not Prime'}
                </div>
            )}
            {mode === 'factors' && (
                <div className="flex gap-2 flex-wrap justify-center">
                    {factors.map((f, i) => (
                        <span key={i} className="bg-blue-600 px-3 py-1 rounded text-white font-mono">{f}</span>
                    ))}
                </div>
            )}
            <Controls run={run} reset={reset} isRunning={isRunning} />
        </div>
    );
};

const ArmstrongVisualizer = ({ speed }) => {
    const [number, setNumber] = useState(0);
    const [currentDigit, setCurrentDigit] = useState(null);
    const [sum, setSum] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [isArmstrong, setIsArmstrong] = useState(null);
    const stopRef = useRef(false);

    useEffect(() => reset(), []);

    const reset = () => {
        stopRef.current = true;
        // Pick a random number, sometimes Armstrong (153, 370, 371, 407)
        const armstrongs = [153, 370, 371, 407, 1634];
        const random = Math.floor(Math.random() * 1000);
        const num = Math.random() > 0.5 ? armstrongs[Math.floor(Math.random() * armstrongs.length)] : random;
        setNumber(num);
        setSum(0);
        setCurrentDigit(null);
        setIsArmstrong(null);
        setIsRunning(false);
    };

    const run = async () => {
        if (isRunning) return;
        setIsRunning(true);
        stopRef.current = false;
        let n = number;
        let digits = String(n).length;
        let tempSum = 0;
        setSum(0);

        while (n > 0) {
            if (stopRef.current) break;
            let d = n % 10;
            setCurrentDigit(d);
            await sleep(speed);
            tempSum += Math.pow(d, digits);
            setSum(tempSum);
            n = Math.floor(n / 10);
        }
        setIsArmstrong(tempSum === number);
        setIsRunning(false);
    };

    return (
        <div className="flex flex-col items-center gap-8">
            <div className="text-4xl font-bold text-white">{number}</div>
            <div className="flex gap-8">
                <div className="flex flex-col items-center">
                    <span className="text-xs text-slate-500">Current Digit</span>
                    <span className="text-2xl text-orange-400 font-mono">{currentDigit !== null ? currentDigit : '-'}</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-xs text-slate-500">Sum</span>
                    <span className="text-2xl text-blue-400 font-mono">{sum}</span>
                </div>
            </div>
            {isArmstrong !== null && (
                <div className={`text-xl font-bold ${isArmstrong ? 'text-green-400' : 'text-red-400'}`}>
                    {isArmstrong ? 'Armstrong Number!' : 'Not Armstrong'}
                </div>
            )}
            <Controls run={run} reset={reset} isRunning={isRunning} />
        </div>
    );
};

const BinaryVisualizer = ({ speed, mode }) => { // mode: 'dec-to-bin' or 'bin-to-dec'
    const [decimal, setDecimal] = useState(0);
    const [binary, setBinary] = useState("");
    const [currentBit, setCurrentBit] = useState(null);
    const [isRunning, setIsRunning] = useState(false);
    const stopRef = useRef(false);

    useEffect(() => reset(), []);

    const reset = () => {
        stopRef.current = true;
        const num = Math.floor(Math.random() * 63) + 1;
        setDecimal(num);
        setBinary(mode === 'bin-to-dec' ? num.toString(2) : "");
        setCurrentBit(null);
        setIsRunning(false);
    };

    const run = async () => {
        if (isRunning) return;
        setIsRunning(true);
        stopRef.current = false;

        if (mode === 'dec-to-bin') {
            let n = decimal;
            let bin = "";
            while (n > 0) {
                if (stopRef.current) break;
                let bit = n % 2;
                setCurrentBit(bit);
                await sleep(speed);
                bin = bit + bin;
                setBinary(bin);
                n = Math.floor(n / 2);
            }
        } else {
            let binStr = binary; // Initial binary string
            let dec = 0;
            let power = 0;
            // We need to iterate from right to left, but for visualization let's just show bits
            for (let i = binStr.length - 1; i >= 0; i--) {
                if (stopRef.current) break;
                let bit = binStr[i];
                setCurrentBit(bit);
                await sleep(speed);
                if (bit === '1') {
                    dec += Math.pow(2, power);
                    setDecimal(dec);
                }
                power++;
            }
        }
        setIsRunning(false);
    };

    return (
        <div className="flex flex-col items-center gap-8">
            <div className="flex items-center gap-8 text-2xl font-mono">
                <div className="flex flex-col items-center">
                    <span className="text-xs text-slate-500">Decimal</span>
                    <span className="text-white">{mode === 'dec-to-bin' ? decimal : (isRunning ? decimal : '?')}</span>
                </div>
                <ArrowRight className="text-slate-600" />
                <div className="flex flex-col items-center">
                    <span className="text-xs text-slate-500">Binary</span>
                    <span className="text-blue-400">{mode === 'bin-to-dec' ? binary : (binary || '-')}</span>
                </div>
            </div>
            <div className="text-slate-400">
                Processing: <span className="text-orange-400 font-bold">{currentBit !== null ? currentBit : '-'}</span>
            </div>
            <Controls run={run} reset={reset} isRunning={isRunning} />
        </div>
    );
};

const FactorialPowerVisualizer = ({ speed, mode }) => { // mode: 'factorial' or 'power'
    const [n, setN] = useState(0);
    const [x, setX] = useState(2); // for power
    const [result, setResult] = useState(1);
    const [currentStep, setCurrentStep] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const stopRef = useRef(false);

    useEffect(() => reset(), []);

    const reset = () => {
        stopRef.current = true;
        if (mode === 'factorial') {
            setN(Math.floor(Math.random() * 8) + 3);
            setResult(1);
        } else {
            setX(Math.floor(Math.random() * 5) + 2);
            setN(Math.floor(Math.random() * 6) + 2);
            setResult(1);
        }
        setCurrentStep(0);
        setIsRunning(false);
    };

    const run = async () => {
        if (isRunning) return;
        setIsRunning(true);
        stopRef.current = false;
        let res = 1;

        if (mode === 'factorial') {
            for (let i = 1; i <= n; i++) {
                if (stopRef.current) break;
                setCurrentStep(i);
                await sleep(speed);
                res *= i;
                setResult(res);
            }
        } else {
            // Simple iterative power for visualization
            for (let i = 1; i <= n; i++) {
                if (stopRef.current) break;
                setCurrentStep(i);
                await sleep(speed);
                res *= x;
                setResult(res);
            }
        }
        setIsRunning(false);
    };

    return (
        <div className="flex flex-col items-center gap-8">
            <div className="text-xl text-slate-400">
                {mode === 'factorial' ? `${n}!` : `${x}^${n}`}
            </div>
            <div className="text-4xl font-bold text-white">{result}</div>
            <div className="text-slate-500">
                Step: {currentStep} / {n}
            </div>
            <Controls run={run} reset={reset} isRunning={isRunning} />
        </div>
    );
};

// --- Shared Controls ---
const Controls = ({ run, reset, isRunning }) => (
    <div className="flex gap-4 mt-4">
        <button
            onClick={run}
            disabled={isRunning}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-lg font-bold text-white transition-colors"
        >
            {isRunning ? 'Running...' : <><Play className="w-4 h-4" /> Start</>}
        </button>
        <button
            onClick={reset}
            className="flex items-center gap-2 px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg font-bold text-white transition-colors"
        >
            <RotateCcw className="w-4 h-4" /> Reset
        </button>
    </div>
);

// --- Main Component ---

const MathsVisualizer = ({ topicId }) => {
    const [speed, setSpeed] = useState(500);

    const renderVisualizer = () => {
        switch (topicId) {
            case 'maths-count-digits': return <CountDigitsVisualizer speed={speed} />;
            case 'maths-reverse-number': return <ReverseVisualizer speed={speed} />;
            case 'maths-palindrome': return <ReverseVisualizer speed={speed} isPalindromeMode={true} />;
            case 'maths-gcd': return <GcdLcmVisualizer speed={speed} mode="gcd" />;
            case 'maths-lcm': return <GcdLcmVisualizer speed={speed} mode="lcm" />;
            case 'maths-check-prime': return <PrimeVisualizer speed={speed} mode="check" />;
            case 'maths-prime-factors': return <PrimeVisualizer speed={speed} mode="factors" />;
            case 'maths-armstrong': return <ArmstrongVisualizer speed={speed} />;
            case 'maths-dec-to-bin': return <BinaryVisualizer speed={speed} mode="dec-to-bin" />;
            case 'maths-bin-to-dec': return <BinaryVisualizer speed={speed} mode="bin-to-dec" />;
            case 'maths-factorial': return <FactorialPowerVisualizer speed={speed} mode="factorial" />;
            case 'maths-power': return <FactorialPowerVisualizer speed={speed} mode="power" />;
            default: return <div className="text-slate-500">Select a topic</div>;
        }
    };

    return (
        <div className="flex flex-col gap-6 w-full">
            {/* Speed Control Header */}
            <div className="flex justify-end items-center gap-4 bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2">
                    <Settings className="w-4 h-4 text-slate-400" />
                    <input
                        type="range"
                        min="50"
                        max="1000"
                        step="50"
                        value={1050 - speed}
                        onChange={(e) => setSpeed(1050 - Number(e.target.value))}
                        className="w-24 md:w-32 accent-blue-500 cursor-pointer"
                    />
                    <span className="text-xs text-slate-500 w-12 text-right">
                        {speed < 200 ? 'Fast' : speed > 600 ? 'Slow' : 'Normal'}
                    </span>
                </div>
            </div>

            {/* Visualizer Area */}
            <div className="bg-slate-950 rounded-xl border border-slate-800 p-8 min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden shadow-inner">
                {renderVisualizer()}
            </div>
        </div>
    );
};

export default MathsVisualizer;
