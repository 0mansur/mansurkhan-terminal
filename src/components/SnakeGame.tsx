'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

const SnakeGame: React.FC<{ onExit: () => void }> = ({ onExit }) => {
    const [snake, setSnake] = useState(INITIAL_SNAKE);
    const [food, setFood] = useState({ x: 5, y: 5 });
    const [direction, setDirection] = useState(INITIAL_DIRECTION);
    const [gameOver, setGameOver] = useState(false);
    const [score, setScore] = useState(0);
    const gameRef = useRef<HTMLDivElement>(null);

    const generateFood = useCallback(() => {
        const x = Math.floor(Math.random() * GRID_SIZE);
        const y = Math.floor(Math.random() * GRID_SIZE);
        return { x, y };
    }, []);

    const moveSnake = useCallback(() => {
        if (gameOver) return;

        setSnake((prev) => {
            const head = prev[0];
            const newHead = {
                x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
                y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
            };

            // Check collision
            if (prev.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
                setGameOver(true);
                return prev;
            }

            const newSnake = [newHead, ...prev];

            // Check food
            if (newHead.x === food.x && newHead.y === food.y) {
                setScore((s) => s + 10);
                setFood(generateFood());
            } else {
                newSnake.pop();
            }

            return newSnake;
        });
    }, [direction, food, gameOver, generateFood]);

    useEffect(() => {
        const interval = setInterval(moveSnake, 150);
        return () => clearInterval(interval);
    }, [moveSnake]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            switch (e.key) {
                case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
                case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
                case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
                case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
                case 'Escape': onExit(); break;
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [direction, onExit]);

    return (
        <div className="flex flex-col items-center justify-center p-4 border border-terminal-green/20 rounded bg-terminal-black/50" ref={gameRef}>
            <div className="mb-4 text-xl font-bold">SNAKE_OS v1.0 | SCORE: {score}</div>
            <div 
                className="relative bg-terminal-black border border-terminal-green/50"
                style={{ width: GRID_SIZE * 15, height: GRID_SIZE * 15 }}
            >
                {snake.map((segment, i) => (
                    <div 
                        key={i}
                        className="absolute bg-terminal-green shadow-[0_0_5px_#00FF41]"
                        style={{ 
                            left: segment.x * 15, 
                            top: segment.y * 15, 
                            width: 14, 
                            height: 14 
                        }}
                    />
                ))}
                <div 
                    className="absolute bg-red-500 shadow-[0_0_8px_#ff0000] rounded-full animate-pulse"
                    style={{ 
                        left: food.x * 15, 
                        top: food.y * 15, 
                        width: 14, 
                        height: 14 
                    }}
                />
                {gameOver && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 text-red-500 font-bold">
                        <div className="text-2xl mb-2">GAME OVER</div>
                        <button 
                            onClick={() => {
                                setSnake(INITIAL_SNAKE);
                                setDirection(INITIAL_DIRECTION);
                                setGameOver(false);
                                setScore(0);
                            }}
                            className="px-4 py-2 border border-red-500 hover:bg-red-500 hover:text-black transition-colors"
                        >
                            RETRY
                        </button>
                        <button 
                            onClick={onExit}
                            className="mt-2 text-sm underline opacity-70"
                        >
                            EXIT
                        </button>
                    </div>
                )}
            </div>
            <div className="mt-4 text-xs opacity-50">USE ARROWS TO MOVE | ESC TO EXIT</div>
        </div>
    );
};

export default SnakeGame;
