'use client';

import Link from 'next/link';
import { Game } from '@/types/game';

interface SelectedGameViewProps {
  game: Game;
  onBack: () => void;
}

export function SelectedGameView({ game, onBack }: SelectedGameViewProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8">
      <div className="text-center mb-8">
        <span className="inline-block px-4 py-1 rounded-full bg-green-500/20 text-green-400 text-sm font-medium tracking-wider mb-4 border border-green-500/30">
          SELECTED
        </span>
        <h1 className="font-orbitron text-4xl md:text-5xl font-black text-white mb-2">
          {game.name}
        </h1>
      </div>

      <div className="relative w-full max-w-lg aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-900 border-2 border-green-500/50 shadow-2xl shadow-green-500/20">
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10" />
        
        {game.imageUrl ? (
          <img
            src={game.imageUrl}
            alt={game.name}
            className="absolute inset-0 w-full h-full object-contain bg-zinc-800"
          />
        ) : (
          <div className="absolute inset-0 bg-zinc-800 flex items-center justify-center">
            <span className="text-zinc-500 font-orbitron text-xl">{game.name}</span>
          </div>
        )}
        
        <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-black/60 backdrop-blur-sm rounded-lg p-3">
              <p className="text-zinc-400 text-xs uppercase tracking-wider mb-1">Playtime</p>
              <p className="text-white font-rajdhani text-lg font-bold">
                {game.playtimeHours > 0 ? `${game.playtimeHours}h` : '0h'}
              </p>
            </div>
            <div className="bg-black/60 backdrop-blur-sm rounded-lg p-3">
              <p className="text-zinc-400 text-xs uppercase tracking-wider mb-1">App ID</p>
              <p className="text-white font-rajdhani text-lg font-bold">{game.appId}</p>
            </div>
          </div>
          
          <a
            href={`https://store.steampowered.com/app/${game.appId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full py-4 rounded-lg bg-[#66c0f4] text-black font-orbitron font-bold text-center hover:bg-[#4db8e8] transition-colors"
          >
            View on Steam
          </a>
        </div>
      </div>

      <p className="mt-8 text-zinc-500 font-rajdhani text-center">
        This is your pick! Browse again to find another game.
      </p>
      
      <div className="flex gap-4 mt-4">
        <button
          onClick={onBack}
          className="text-zinc-400 hover:text-white font-rajdhani transition-colors"
        >
          Continue browsing
        </button>
        <span className="text-zinc-600">|</span>
        <Link
          href="/"
          className="text-[#66c0f4] hover:underline font-rajdhani"
        >
          Start over
        </Link>
      </div>
    </div>
  );
}
