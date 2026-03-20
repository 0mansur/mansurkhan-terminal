'use client';

import React from 'react';
import MatrixBackground from '@/components/MatrixBackground';
import Terminal from '@/components/Terminal';
import { Github, Twitter, Linkedin, Mail, Shield } from 'lucide-react';

export default function Home() {
  return (
    <main className="relative min-h-screen w-full flex items-center justify-center p-4">
      {/* Background Layer */}
      <div className="fixed inset-0 z-0">
        <MatrixBackground />
        <div className="scanline" />
        <div className="crt-overlay" />
      </div>

      {/* Main Terminal UI */}
      <div className="relative z-10 w-full flex flex-col items-center">
        <header className="mb-8 flex flex-col items-center animate-pulse">
            <div className="flex items-center gap-3 text-terminal-green mb-2">
                <Shield size={32} />
                <h1 className="text-3xl md:text-5xl font-black tracking-tighter">MANSURKHAN_SEC</h1>
            </div>
            <div className="h-0.5 w-64 bg-gradient-to-r from-transparent via-terminal-green to-transparent opacity-50" />
            <p className="text-xs mt-2 font-mono tracking-widest opacity-60">ACCESS_GRANTED // SECURE_SOCKET_ESTABLISHED</p>
        </header>

        <Terminal />
        
        <footer className="mt-8 text-[10px] uppercase tracking-widest opacity-30 pointer-events-none">
          © 2026 MANSURKHAN // ALL_RIGHTS_RESERVED // KERNEL_VERSION: 15.1.7
        </footer>
      </div>

      {/* Fixed Social Sidebar */}
      <div className="fixed left-6 bottom-6 z-20 hidden md:flex flex-col gap-6">
        <SocialIcon href="https://github.com/mansurkhan" icon={<Github size={20} />} label="GitHub" />
        <SocialIcon href="https://linkedin.com" icon={<Linkedin size={20} />} label="LinkedIn" />
        <SocialIcon href="https://twitter.com" icon={<Twitter size={20} />} label="Twitter" />
        <SocialIcon href="mailto:contact@mansurkhan.com" icon={<Mail size={20} />} label="Email" />
        <div className="w-px h-24 bg-terminal-green/30 mx-auto" />
      </div>
    </main>
  );
}

function SocialIcon({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="group relative flex items-center justify-center w-10 h-10 border border-terminal-green/20 rounded bg-terminal-black/50 text-terminal-green hover:bg-terminal-green hover:text-terminal-black transition-all duration-300 shadow-[0_0_10px_rgba(0,255,65,0.1)] hover:shadow-[0_0_20px_rgba(0,255,65,0.4)]"
      aria-label={label}
    >
      {icon}
      <span className="absolute left-14 px-2 py-1 bg-terminal-green text-terminal-black text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
        {label}
      </span>
    </a>
  );
}
