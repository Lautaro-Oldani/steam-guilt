'use client';

import { useState, useEffect, useCallback, Suspense, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { Game } from '@/types/game';
import { LibraryResponse, PitchResponse } from '@/types/api';
import { GameCard } from './components/game-card';
import { SwipeControls } from './components/swipe-controls';
import { ConfirmModal } from './components/confirm-modal';
import { SelectedGameView } from './components/selected-game-view';

const PAGE_SIZE = 15;
const PREFETCH_THRESHOLD = 5;
const SWIPE_THRESHOLD = 100;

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
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<{ message: string; isPrivate: boolean } | null>(null);

  const x = useMotionValue(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const rotate = useTransform(x, [-200, 0, 200], [-20, 0, 20]);
  const likeOpacity = useTransform(x, [0, 50, 100], [0, 0.5, 1]);
  const dislikeOpacity = useTransform(x, [0, -50, -100], [0, 0.5, 1]);

  const fetchGames = useCallback(async (newOffset: number, newSeed?: number) => {
    if (isLoading) return;
    
    const seedToUse = newSeed ?? seed;
    if (seedToUse === null) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const params = new URLSearchParams({
        steamId,
        offset: String(newOffset),
        limit: String(PAGE_SIZE),
        seed: String(seedToUse),
      });
      
      const response = await fetch(`/api/library?${params}`);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || errorData.error || 'Failed to fetch library');
      }
      
      const data: LibraryResponse = await response.json();
      
      if (newOffset === 0) {
        setGames(data.games);
      } else {
        setGames(prev => [...prev, ...data.games]);
      }
      
      setHasMore(data.hasMore);
      setOffset(newOffset + data.games.length);
    } catch (err) {
      console.error('Error fetching games:', err);
      const isPrivate = err instanceof Error && err.message.includes('private');
      setError({ 
        message: err instanceof Error ? err.message : 'Failed to load library',
        isPrivate 
      });
      setGames([]);
      setHasMore(false);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, seed, steamId]);

  const fetchPitch = useCallback(async (game: Game) => {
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
  }, []);

  useEffect(() => {
    if (!steamId || seed !== null) return;
    
    const newSeed = Math.floor(Math.random() * 100000);
    setSeed(newSeed);
    fetchGames(0, newSeed);
  }, [steamId, seed, fetchGames]);

  useEffect(() => {
    if (!hasMore || isLoading) return;
    
    const remainingGames = games.length - currentIndex;
    
    if (remainingGames <= PREFETCH_THRESHOLD) {
      fetchGames(offset);
    }
  }, [currentIndex, games.length, hasMore, isLoading, offset, fetchGames]);

  useEffect(() => {
    const currentGame = games[currentIndex];
    if (currentGame) {
      setPitch(null);
      fetchPitch(currentGame);
    }
  }, [currentIndex, games, fetchPitch]);

  const handleSwipe = useCallback((dir: 'left' | 'right') => {
    setDirection(dir);
    setTimeout(() => {
      if (dir === 'right') {
        setSelectedGame(games[currentIndex]);
      } else {
        console.log('Swiped left:', games[currentIndex]?.name);
        setCurrentIndex(prev => prev + 1);
      }
      setDirection(null);
      x.set(0);
    }, 300);
  }, [currentIndex, games, x]);

  const handleDragEnd = useCallback((_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
    const swipeDir = info.offset.x > 0 ? 'right' : 'left';
    const shouldSwipe = Math.abs(info.offset.x) > SWIPE_THRESHOLD || Math.abs(info.velocity.x) > 500;
    
    if (shouldSwipe) {
      handleSwipe(swipeDir);
    } else {
      x.set(0);
    }
  }, [handleSwipe, x]);

  const handleLike = () => {
    handleSwipe('right');
  };

  const handleDislikeClick = () => {
    setShowConfirm(true);
  };

  const currentGame = games[currentIndex];

  const handleConfirmDiscard = () => {
    console.log('Discarded:', currentGame?.name);
    setShowConfirm(false);
    setCurrentIndex(prev => prev + 1);
  };

  const handleCancelDiscard = () => {
    setShowConfirm(false);
  };

  const handleBack = () => {
    setSelectedGame(null);
  };

  const handleRetry = () => {
    window.location.href = '/';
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

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4">
        <h1 className="font-orbitron text-2xl font-bold text-red-400 mb-4">
          {error.isPrivate ? 'Private Profile' : 'Oops!'}
        </h1>
        <p className="text-zinc-400 font-rajdhani text-center mb-6">
          {error.isPrivate 
            ? 'This Steam profile is private. Make it public to view their library.'
            : error.message
          }
        </p>
        {!error.isPrivate && (
          <p className="text-zinc-500 font-rajdhani text-sm text-center mb-8">
            Make sure you entered a valid Steam ID or URL.
          </p>
        )}
        <button
          onClick={handleRetry}
          className="group relative inline-flex items-center gap-3 px-8 py-4 font-orbitron font-bold text-sm uppercase tracking-wider"
        >
          <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#66c0f4] to-[#1b2838] opacity-80 group-hover:opacity-100 transition-opacity" />
          <span className="relative flex items-center gap-2">
            Try Again
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            </svg>
          </span>
        </button>
      </div>
    );
  }

  if (selectedGame && !direction) {
    return <SelectedGameView game={selectedGame} onBack={handleBack} />;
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

  const getCardVariants = () => {
    if (direction === 'left') {
      return {
        x: -500,
        opacity: 0,
        transition: { duration: 0.3 }
      };
    }
    if (direction === 'right') {
      return {
        x: 500,
        opacity: 0,
        transition: { duration: 0.3 }
      };
    }
    return { x: 0, opacity: 1 };
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8">
      <div className="relative w-full max-w-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentGame.appId}
            ref={cardRef}
            className="relative"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={direction ? getCardVariants() : { scale: 1, opacity: 1, x: 0 }}
            exit={direction ? getCardVariants() : undefined}
            transition={{ duration: 0.2 }}
            style={{ x, rotate }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.7}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={(_, info) => {
              setIsDragging(false);
              handleDragEnd(_, info);
            }}
          >
            <GameCard 
              game={gameWithPitch} 
              isLoadingPitch={isLoadingPitch}
            />
            
            <motion.div 
              className="absolute top-4 left-4 px-4 py-2 bg-green-500/80 rounded-full"
              style={{ opacity: likeOpacity }}
            >
              <span className="text-white font-orbitron font-bold text-lg">LIKE</span>
            </motion.div>
            
            <motion.div 
              className="absolute top-4 right-4 px-4 py-2 bg-red-500/80 rounded-full"
              style={{ opacity: dislikeOpacity }}
            >
              <span className="text-white font-orbitron font-bold text-lg">NOPE</span>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
      
      <div className={`transition-opacity duration-200 ${isDragging ? 'opacity-30' : 'opacity-100'}`}>
        <SwipeControls
          onLike={handleLike}
          onDislike={handleDislikeClick}
        />
      </div>
      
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
