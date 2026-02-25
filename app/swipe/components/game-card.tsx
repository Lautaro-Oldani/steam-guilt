'use client';

import { Game } from '@/types/game';

interface GameCardProps {
  game: Game & { pitch?: string };
  isLoadingPitch?: boolean;
}

export function GameCard({ game, isLoadingPitch }: GameCardProps) {
  return (
    <div className="relative w-full max-w-md aspect-[2/3] rounded-3xl overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 shadow-2xl shadow-[#66c0f4]/10 mb-8">
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-[#66c0f4]/5" />
      
      <div className="relative w-full h-full flex flex-col">
        <div className="flex-1 flex items-center justify-center p-4">
          {game.imageUrl ? (
            <img
              src={game.imageUrl}
              alt={game.name}
              className="max-h-full max-w-full object-contain drop-shadow-2xl"
            />
          ) : (
            <span className="text-zinc-500 font-orbitron text-xl">{game.name}</span>
          )}
        </div>
        
        <div className="p-6 bg-gradient-to-t from-zinc-900 via-zinc-900/90 to-transparent">
          <h2 className="font-orbitron text-xl font-bold text-white mb-3 text-center line-clamp-2">
            {game.name}
          </h2>
          
          {isLoadingPitch ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-[#66c0f4] border-t-transparent rounded-full animate-spin" />
              <p className="text-zinc-400 text-sm">Generating pitch...</p>
            </div>
          ) : game.pitch && (
            <p className="font-rajdhani text-[#66c0f4] text-lg italic text-center leading-relaxed animate-pulse">
              &ldquo;{game.pitch}&rdquo;
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
