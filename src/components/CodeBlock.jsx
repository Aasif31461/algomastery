import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const CodeBlock = ({ code, language }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-slate-950 rounded-lg overflow-hidden border border-slate-800 font-mono text-sm relative group">
            <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs text-slate-400 flex justify-between items-center">
                <span>{language === 'java' ? 'Java' : 'Python'}</span>
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 hover:text-white transition-colors"
                >
                    {copied ? (
                        <>
                            <Check className="w-3 h-3 text-green-400" />
                            <span className="text-green-400">Copied!</span>
                        </>
                    ) : (
                        <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                        </>
                    )}
                </button>
            </div>
            <pre className="p-4 overflow-x-auto text-slate-300 custom-scrollbar">
                <code>{code}</code>
            </pre>
        </div>
    );
};

export default CodeBlock;
