import { useEffect } from 'react';

export default function ARModal({ artwork, onClose }) {
  // Lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 ar-modal-enter" onClick={onClose}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-primary/90 backdrop-blur-md"></div>

      {/* Modal Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 pointer-events-none">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-full bg-surface/50 text-text-main hover:bg-accent-pink transition-colors pointer-events-auto border border-surface cursor-pointer z-10"
        >
          <i className="fa-solid fa-xmark text-xl"></i>
        </button>

        {/* Phone Mockup Frame */}
        <div
          className="relative w-full max-w-[375px] h-[812px] max-h-[80vh] bg-black rounded-[40px] border-[8px] border-surface shadow-[0_0_60px_rgba(233,69,96,0.2)] overflow-hidden pointer-events-auto flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Notch */}
          <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-20">
            <div className="w-32 h-6 bg-surface rounded-b-xl"></div>
          </div>

          {/* AR Viewport */}
          <div className="relative flex-1 bg-zinc-900 overflow-hidden">
            {/* Background Street Photo */}
            <img
              className="absolute inset-0 w-full h-full object-cover opacity-60"
              src="https://images.unsplash.com/photo-1561542320-9a18cd340e3d?w=800&q=80"
              alt="Ukrainian urban alleyway"
            />

            {/* Overlaid Artwork (Simulated AR) */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[80%] h-[60%] border-2 border-accent-pink/50 rounded-lg shadow-[0_0_30px_rgba(233,69,96,0.4)] bg-black/40 backdrop-blur-sm overflow-hidden p-1">
                <img
                  className="w-full h-full object-cover rounded opacity-90"
                  src={artwork.image}
                  alt={artwork.title}
                />
              </div>
            </div>

            {/* AR UI Overlay Frame */}
            <div className="absolute inset-0 border-[2px] border-accent-pink/20 m-4 rounded-xl pointer-events-none"></div>

            {/* Crosshair */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 border border-white/30 rounded-full flex items-center justify-center pointer-events-none">
              <div className="w-1 h-1 bg-accent-pink rounded-full shadow-[0_0_10px_#E94560]"></div>
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="h-24 bg-surface border-t border-white/10 flex items-center justify-center gap-8 px-6">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-text-muted">
              <i className="fa-solid fa-camera"></i>
            </div>
            <div className="w-16 h-16 rounded-full border-4 border-accent-pink flex items-center justify-center bg-accent-pink/20">
              <div className="w-12 h-12 rounded-full bg-accent-pink"></div>
            </div>
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-text-muted">
              <i className="fa-solid fa-video"></i>
            </div>
          </div>
        </div>

        <p className="mt-6 font-inter text-sm text-text-muted tracking-widest uppercase pointer-events-auto">
          AR Перегляд — Демо-версія
        </p>
      </div>
    </div>
  );
}
