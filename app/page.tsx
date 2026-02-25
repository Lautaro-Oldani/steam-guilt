'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [error, setError] = useState('');

  const extractSteamId = (input: string): string | null => {
    const patterns = [
      /steamcommunity\.com\/id\/([a-zA-Z0-9_-]+)/,
      /steamcommunity\.com\/profiles\/(\d+)/,
      /^(\d{17})$/,
      /^([a-zA-Z0-9_-]+)$/,
    ];

    for (const pattern of patterns) {
      const match = input.match(pattern);
      if (match) return match[1];
    }
    return null;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = (e.currentTarget.elements.namedItem('steamId') as HTMLInputElement).value;
    
    if (!input.trim()) {
      setError('Please enter your Steam profile URL or ID');
      return;
    }
    
    const steamId = extractSteamId(input);
    if (!steamId) {
      setError('Invalid format. Use your Steam profile URL, Vanity URL, or 17-digit Steam ID');
      return;
    }
    
    setError('');
    router.push(`/swipe?steamId=${encodeURIComponent(steamId)}`);
  };
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <div className="mb-8">
          <span className="inline-block px-4 py-1 rounded-full bg-[#66c0f4]/20 text-[#66c0f4] text-sm font-medium tracking-wider mb-4 border border-[#66c0f4]/30">
            STEAM LIBRARY DISCOVERY
          </span>
        </div>
        
        <h1 className="font-orbitron text-5xl md:text-7xl font-black tracking-tight mb-6">
          <span className="text-white">STEAM</span>
          <span className="text-[#66c0f4]"> GUILT</span>
        </h1>
        
        <p className="font-rajdhani text-xl md:text-2xl text-zinc-400 mb-12 font-light">
          Discover games you already own but never played
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="text"
              name="steamId"
              placeholder="Paste your Steam profile URL or ID"
              className="w-full max-w-lg rounded-lg border border-zinc-700 bg-zinc-900/50 px-6 py-4 text-white placeholder-zinc-500 focus:border-[#66c0f4] focus:outline-none focus:ring-1 focus:ring-[#66c0f4] font-rajdhani text-lg"
            />
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#66c0f4]/10 to-transparent opacity-0 focus-within:opacity-100 pointer-events-none" />
          </div>
          
          {error && (
            <p className="text-red-400 text-sm font-rajdhani text-center animate-pulse">
              {error}
            </p>
          )}
          
          <button
            type="submit"
            className="group relative inline-flex items-center gap-3 px-8 py-4 font-orbitron font-bold text-sm uppercase tracking-wider"
          >
            <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#66c0f4] to-[#1b2838] opacity-80 group-hover:opacity-100 transition-opacity" />
            <span className="relative flex items-center gap-2">
              Start Swiping
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </button>
        </form>
        
        <p className="mt-8 text-zinc-500 text-sm font-rajdhani">
          Works with: Profile URL, Vanity URL, or 17-digit Steam ID
        </p>
      </div>
      
      <footer className="absolute bottom-6 text-zinc-600 text-xs font-rajdhani">
        No login required • Your data stays private
      </footer>
    </div>
  );
}
