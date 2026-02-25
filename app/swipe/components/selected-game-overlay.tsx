'use client';

import { Game } from '@/types/game';

interface SelectedGameOverlayProps {
  game: Game;
  onContinue: () => void;
}

export function SelectedGameOverlay({ game, onContinue }: SelectedGameOverlayProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={onContinue}
      />
      
      <div className="relative bg-zinc-900 border border-zinc-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="relative h-64 overflow-hidden rounded-t-2xl">
          {game.imageUrl && (
            <img
              src={game.imageUrl}
              alt={game.name}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent" />
        </div>
        
        <div className="p-6 -mt-20 relative z-10">
          <h2 className="font-orbitron text-3xl font-bold text-white mb-4">
            {game.name}
          </h2>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-zinc-800 rounded-lg p-4">
              <p className="text-zinc-400 text-xs uppercase tracking-wider mb-1">Playtime</p>
              <p className="text-white font-rajdhani text-xl">
                {game.playtimeHours > 0 ? `${game.playtimeHours}h` : 'Not played'}
              </p>
            </div>
            <div className="bg-zinc-800 rounded-lg p-4">
              <p className="text-zinc-400 text-xs uppercase tracking-wider mb-1">App ID</p>
              <p className="text-white font-rajdhani text-xl">{game.appId}</p>
            </div>
          </div>
          
          <div className="flex gap-3">
            <a
              href={`https://store.steampowered.com/app/${game.appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-4 py-3 rounded-lg bg-[#66c0f4] text-black font-rajdhani font-bold text-center hover:bg-[#4db8e8] transition-colors"
            >
              View on Steam
            </a>
            <button
              onClick={onContinue}
              className="flex-1 px-4 py-3 rounded-lg border border-zinc-600 text-white font-rajdhani font-bold hover:bg-zinc-800 transition-colors"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
