'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Game } from '@/types/game';
import { PAGE_SIZE } from '@/utils/constants';
import { GameCard } from './components/game-card';
import { SwipeControls } from './components/swipe-controls';
import { ConfirmModal } from './components/confirm-modal';
import { SelectedGameView } from './components/selected-game-view';

interface LibraryResponse {
  games: Game[];
  nextOffset: number | null;
  hasMore: boolean;
  totalCount: number;
}

interface PitchResponse {
  gameId: string;
  pitch: string;
}

function SwipeContent() {
  const searchParams = useSearchParams();
  const steamId = searchParams.get('steamId') || '';
  
  const [games, setGames] = useState<Game[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [seed, setSeed] = useState<number | null>(null);
  const [pitch, setPitch] = useState<string | null>(null);
  const [isLoadingPitch, setIsLoadingPitch] = useState(false);

  const fetchGames = async (newOffset: number, newSeed?: number) => {
    if (isLoading) return;
    
    const seedToUse = newSeed ?? seed;
    if (seedToUse === null) return;
    
    setIsLoading(true);
    
    try {
      const params = new URLSearchParams({
        steamId,
        offset: String(newOffset),
        limit: String(PAGE_SIZE),
        seed: String(seedToUse),
      });
      
      const response = await fetch(`/api/library?${params}`);
      const data: LibraryResponse = await response.json();
      
      if (newOffset === 0) {
        setGames(data.games);
      } else {
        setGames(prev => [...prev, ...data.games]);
      }
      
      setHasMore(data.hasMore);
      setOffset(newOffset + data.games.length);
    } catch (error) {
      console.error('Error fetching games:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchPitch = async (game: Game) => {
    setIsLoadingPitch(true);
    try {
      const params = new URLSearchParams({
        gameName: game.name,
      });
      const response = await fetch(`/api/games/${game.appId}/pitch?${params}`);
      const data: PitchResponse = await response.json();
      setPitch(data.pitch);
    } catch (error) {
      console.error('Error fetching pitch:', error);
      setPitch(null);
    } finally {
      setIsLoadingPitch(false);
    }
  };

  useEffect(() => {
    if (!steamId || seed !== null) return;
    
    const newSeed = Math.floor(Math.random() * 100000);
    setSeed(newSeed);
    fetchGames(0, newSeed);
  }, [steamId]);

  useEffect(() => {
    if (!hasMore || isLoading) return;
    
    const remainingGames = games.length - currentIndex;
    const prefetchThreshold = 5;
    
    if (remainingGames <= prefetchThreshold) {
      fetchGames(offset);
    }
  }, [currentIndex, games.length, hasMore, isLoading, offset]);

  useEffect(() => {
    const currentGame = games[currentIndex];
    if (currentGame) {
      setPitch(null);
      fetchPitch(currentGame);
    }
  }, [currentIndex, games]);

  const currentGame = games[currentIndex];

  const handleLike = () => {
    if (currentGame) {
      setSelectedGame(currentGame);
    }
  };

  const handleDislikeClick = () => {
    setShowConfirm(true);
  };

  const handleConfirmDiscard = () => {
    console.log('Discarded:', currentGame?.name);
    setShowConfirm(false);
    setCurrentIndex(prev => prev + 1);
  };

  const handleCancelDiscard = () => {
    setShowConfirm(false);
  };

  if (!steamId) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-zinc-400 font-rajdhani">No Steam ID provided</p>
      </div>
    );
  }

  if (isLoading && games.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#66c0f4] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-zinc-400 font-rajdhani">Loading your library...</p>
        </div>
      </div>
    );
  }

  if (selectedGame) {
    return <SelectedGameView game={selectedGame} />;
  }

  if (!currentGame) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4">
        <h1 className="font-orbitron text-2xl font-bold text-white mb-4">
          All Done!
        </h1>
        <p className="text-zinc-400 font-rajdhani text-center">
          You&apos;ve gone through all your games. Check back later for more discoveries!
        </p>
      </div>
    );
  }

  const gameWithPitch = { ...currentGame, pitch: pitch || undefined };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md aspect-[2/3] rounded-3xl overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 shadow-2xl shadow-[#66c0f4]/10 mb-8 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-[#66c0f4]/5" />
        
        <div className="relative w-full h-full flex flex-col">
          <div className="flex-1 flex items-center justify-center p-4">
            <img
              src={currentGame?.imageUrl}
              alt={currentGame?.name}
              className="max-h-full max-w-full object-contain drop-shadow-2xl"
            />
          </div>
          
          <div className="p-6 bg-gradient-to-t from-zinc-900 via-zinc-900/90 to-transparent">
            <h2 className="font-orbitron text-xl font-bold text-white mb-3 text-center line-clamp-2">
              {currentGame?.name}
            </h2>
            
            {isLoadingPitch ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-[#66c0f4] border-t-transparent rounded-full animate-spin" />
                <p className="text-zinc-400 text-sm">Generating pitch...</p>
              </div>
            ) : pitch && (
              <p className="font-rajdhani text-[#66c0f4] text-lg italic text-center leading-relaxed animate-pulse">
                &ldquo;{pitch}&rdquo;
              </p>
            )}
          </div>
        </div>
      </div>
      
      {isLoadingPitch && (
        <p className="text-zinc-500 font-rajdhani text-sm mb-4">
          Generating pitch...
        </p>
      )}
      
      <SwipeControls
        onLike={handleLike}
        onDislike={handleDislikeClick}
      />
      
      <p className="mt-4 text-zinc-500 font-rajdhani text-sm">
        {currentIndex + 1} of {games.length} • {hasMore ? 'Loading more...' : 'All loaded'}
      </p>
      
      <ConfirmModal
        isOpen={showConfirm}
        gameName={currentGame?.name || ''}
        onConfirm={handleConfirmDiscard}
        onCancel={handleCancelDiscard}
      />
    </div>
  );
}

export default function SwipePage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#66c0f4] border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <SwipeContent />
    </Suspense>
  );
}
