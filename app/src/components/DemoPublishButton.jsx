import { useState, useEffect } from 'react';
import { useDemoPublish } from '../context/DemoPublishContext';

export default function DemoPublishButton() {
  const { publish, isPublished } = useDemoPublish();
  const [showToast, setShowToast] = useState(false);
  const [animating, setAnimating] = useState(false);

  const handleClick = () => {
    if (isPublished || animating) return;
    setAnimating(true);

    // Short delay for dramatic effect
    setTimeout(() => {
      publish();
      setShowToast(true);
      setAnimating(false);
    }, 600);
  };

  // Auto-hide toast after 5 seconds
  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  return (
    <>
      {/* The Button */}
      <button
        onClick={handleClick}
        disabled={isPublished}
        className={`
          group relative overflow-hidden font-inter font-bold text-[14px] uppercase tracking-wider
          px-8 py-4 rounded-[4px] transition-all duration-500 cursor-pointer
          ${isPublished
            ? 'bg-surface/60 text-text-muted border border-surface/50 cursor-default opacity-60'
            : animating
              ? 'bg-accent-purple text-white border border-accent-purple scale-95'
              : 'bg-gradient-to-r from-accent-pink to-accent-purple text-white border border-accent-pink/50 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(233,69,96,0.4)]'
          }
        `}
      >
        {/* Shine sweep effect */}
        {!isPublished && !animating && (
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
        )}

        {/* Loading spinner */}
        {animating && (
          <span className="absolute inset-0 flex items-center justify-center">
            <svg className="animate-spin w-5 h-5 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
          </span>
        )}

        <span className={`relative z-10 flex items-center gap-2 ${animating ? 'opacity-0' : ''}`}>
          {isPublished ? (
            <>
              <i className="fa-solid fa-check" />
              Опубліковано
            </>
          ) : (
            <>
              <i className="fa-solid fa-bolt" />
              Симулювати публікацію
            </>
          )}
        </span>
      </button>

      {/* Toast Notification */}
      {showToast && (
        <div
          className="fixed bottom-6 right-6 z-50 max-w-sm animate-slide-up"
          style={{
            animation: 'slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="bg-surface border border-accent-pink/30 rounded-[8px] p-5 shadow-[0_8px_40px_rgba(233,69,96,0.25)] backdrop-blur-md flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-accent-pink/20 flex items-center justify-center flex-shrink-0">
              <i className="fa-solid fa-party-horn text-accent-pink text-lg" />
            </div>
            <div className="flex-1">
              <p className="font-inter text-sm font-bold text-white mb-1">
                Успішна публікація!
              </p>
              <p className="font-inter text-xs text-text-muted leading-relaxed">
                Вітаємо! Новий арт «Паляниця» успішно пройшов голосування та доданий до галереї!
              </p>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="text-text-muted hover:text-white transition-colors cursor-pointer"
            >
              <i className="fa-solid fa-xmark text-sm" />
            </button>
          </div>
        </div>
      )}

      {/* Inline keyframes for the toast */}
      <style>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </>
  );
}
