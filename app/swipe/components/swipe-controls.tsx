'use client';

interface SwipeControlsProps {
  onLike: () => void;
  onDislike: () => void;
}

export function SwipeControls({ onLike, onDislike }: SwipeControlsProps) {
  return (
    <div className="flex items-center justify-center gap-6 mt-6">
      <button
        onClick={onDislike}
        className="group w-18 h-18 rounded-full border-2 border-red-500/30 bg-red-500/5 hover:bg-red-500/20 hover:border-red-500/60 flex items-center justify-center transition-all hover:scale-110 hover:shadow-[0_0_30px_rgba(239,68,68,0.3)]"
        aria-label="Dislike"
      >
        <svg className="w-10 h-10 text-red-400 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      
      <button
        onClick={onLike}
        className="group w-20 h-20 rounded-full border-2 border-[#66c0f4]/30 bg-[#66c0f4]/5 hover:bg-[#66c0f4]/20 hover:border-[#66c0f4]/60 flex items-center justify-center transition-all hover:scale-110 hover:shadow-[0_0_30px_rgba(102,192,244,0.3)]"
        aria-label="Like"
      >
        <svg className="w-12 h-12 text-[#66c0f4] group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>
    </div>
  );
}
