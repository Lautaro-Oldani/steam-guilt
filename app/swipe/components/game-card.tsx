'use client';

import { Game } from '@/types/game';

interface GameCardProps {
  game: Game & { pitch?: string };
}

export function GameCard({ game }: GameCardProps) {
  return (
    <div className="relative w-full max-w-md aspect-[2/3] rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl">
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
      
      <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
        <h2 className="font-orbitron text-2xl font-bold text-white mb-2 line-clamp-2">
          {game.name}
        </h2>
        
        {game.playtimeHours > 0 && (
          <p className="font-rajdhani text-zinc-400 text-sm mb-3">
            {game.playtimeHours}h played
          </p>
        )}
        
        {game.pitch && (
          <p className="font-rajdhani text-[#66c0f4] text-sm italic">
            &ldquo;{game.pitch}&rdquo;
          </p>
        )}
      </div>
    </div>
  );
}
