'use client';

import React, { useState, useEffect, useRef } from 'react';
import { translations, Language } from '@/translations';
import SnakeGame from './SnakeGame';
import { Terminal as TerminalIcon, ChevronRight } from 'lucide-react';

interface HistoryItem {
  command: string;
  output: string | React.ReactNode;
  type?: 'input' | 'output' | 'system';
}

const Terminal: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showSnake, setShowSnake] = useState(false);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const t = translations[lang];

  useEffect(() => {
    setHistory([{ command: '', output: t.welcome, type: 'system' }]);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    const [baseCmd, ...args] = trimmedCmd.split(' ');

    if (!trimmedCmd) return;

    setCommandHistory(prev => [cmd, ...prev]);
    setHistoryIndex(-1);

    let output: string | React.ReactNode = '';

    switch (baseCmd) {
      case 'help':
        output = t.help;
        break;
      case 'about':
        output = t.about;
        break;
      case 'work':
        output = t.work;
        break;
      case 'exp':
        output = t.exp;
        break;
      case 'skills':
        output = t.skills;
        break;
      case 'clear':
        setHistory([]);
        return;
      case 'socials':
        output = t.socials;
        break;
      case 'email':
        output = t.email;
        break;
      case 'lang':
        if (args[0] && translations[args[0] as Language]) {
          setLang(args[0] as Language);
          output = translations[args[0] as Language].langChanged;
        } else {
          output = "Usage: lang [uz|en|de]";
        }
        break;
      case 'snake':
        setShowSnake(true);
        output = "Starting SnakeOS...";
        break;
      default:
        output = t.unknown;
    }

    setHistory(prev => [...prev, { command: cmd, output, type: 'input' }]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      } else {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  if (showSnake) {
    return (
      <div className="terminal-container w-full max-w-4xl h-[600px] flex items-center justify-center">
        <SnakeGame onExit={() => setShowSnake(false)} />
      </div>
    );
  }

  return (
    <div 
      className="terminal-container w-full max-w-4xl h-[600px] flex flex-col font-mono"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="bg-terminal-green/10 px-4 py-2 border-b border-terminal-green/30 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs">
          <TerminalIcon size={14} />
          <span>MANSURKHAN_TERMINAL_v2.0.sh</span>
        </div>
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 p-4 overflow-y-auto space-y-2 scrollbar-hide"
      >
        {history.map((item, idx) => (
          <div key={idx} className="animate-in fade-in slide-in-from-left-2 duration-300">
            {item.type === 'input' && (
              <div className="flex items-center">
                <span className="terminal-prompt">guest@mansurkhan:~$</span>
                <span>{item.command}</span>
              </div>
            )}
            <div className={`mt-1 ${item.type === 'system' ? 'text-blue-400' : 'text-terminal-dim'}`}>
              {item.output}
            </div>
          </div>
        ))}
        
        <div className="flex items-center mt-2">
          <span className="terminal-prompt">guest@mansurkhan:~$</span>
          <input
            ref={inputRef}
            type="text"
            className="terminal-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            spellCheck={false}
          />
          <div className="w-2 h-5 bg-terminal-green animate-blink ml-1" />
        </div>
      </div>

      <div className="px-4 py-1 text-[10px] opacity-40 border-t border-terminal-green/10 flex justify-between">
        <span>STATUS: ENCRYPTED_STABLE</span>
        <span>LANG: {lang.toUpperCase()}</span>
      </div>
    </div>
  );
};

export default Terminal;
