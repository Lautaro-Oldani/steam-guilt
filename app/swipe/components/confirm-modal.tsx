'use client';

interface ConfirmModalProps {
  isOpen: boolean;
  gameName: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({ isOpen, gameName, onConfirm, onCancel }: ConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onCancel}
      />
      
      <div className="relative bg-zinc-900 border border-zinc-700 rounded-2xl p-6 max-w-sm w-full shadow-2xl">
        <h3 className="font-orbitron text-xl font-bold text-white mb-2">
          Discard {gameName}?
        </h3>
        <p className="font-rajdhani text-zinc-400 mb-6">
          This will remove it from your discovery queue. You can always find it in your library later.
        </p>
        
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-3 rounded-lg border border-zinc-600 text-zinc-300 font-rajdhani font-medium hover:bg-zinc-800 transition-colors"
          >
            Keep Playing
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-3 rounded-lg bg-red-600 text-white font-rajdhani font-medium hover:bg-red-700 transition-colors"
          >
            Discard
          </button>
        </div>
      </div>
    </div>
  );
}
