import { Link } from 'react-router-dom';
import VotingCard from '../components/VotingCard';
import PageTitle from '../components/PageTitle';
import DemoPublishButton from '../components/DemoPublishButton';
import useLocalStorage from '../hooks/useLocalStorage';

export default function VotingPage() {
  const [submissions, setSubmissions] = useLocalStorage('streetart-submissions', []);

  // Filter to only show items with status "voting"
  const votingItems = submissions.filter((a) => a.status === 'voting');

  const handleVoteUp = (id) => {
    setSubmissions((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, votesUp: (a.votesUp || 0) + 1 } : a
      )
    );
  };

  const handleVoteDown = (id) => {
    setSubmissions((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, votesDown: (a.votesDown || 0) + 1 } : a
      )
    );
  };

  const handleDelete = (id) => {
    setSubmissions((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="max-w-[800px] mx-auto px-4 md:px-6 py-16">
      {/* Page header */}
      <div className="text-center mb-16 relative">
        <h1 className="font-bebas text-[48px] text-white leading-none tracking-wide mb-4 relative inline-block">
          ГОЛОСУВАННЯ СПІЛЬНОТИ
          <div className="absolute -bottom-2 left-0 w-full h-1 bg-accent-pink shadow-[0_0_15px_rgba(233,69,96,0.6)]"></div>
        </h1>
        <p className="font-inter text-[16px] text-text-muted mt-6">
          Голосуйте за роботи, додані спільнотою. Допоможіть вирішити, що потрапить в обране.
        </p>
      </div>

      {/* Demo Publish Section */}
      <div className="mb-12 bg-surface/30 backdrop-blur-sm rounded-[12px] border border-accent-purple/20 p-6 md:p-8 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-48 h-48 bg-accent-pink/10 rounded-full blur-[60px] pointer-events-none" />
        <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-accent-purple/15 rounded-full blur-[50px] pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex-1">
            <h3 className="font-bebas text-2xl text-white tracking-wider mb-2 flex items-center gap-2">
              <i className="fa-solid fa-flask text-accent-purple" />
              ДЕМО-РЕЖИМ
            </h3>
            <p className="font-inter text-sm text-text-muted leading-relaxed">
              Натисніть кнопку, щоб побачити, як арт автоматично публікується після перемоги в голосуванні.
              Новий мурал з'явиться у Галереї та на Мапі.
            </p>
          </div>
          <DemoPublishButton />
        </div>
      </div>

      {/* Voting Feed */}
      <div className="flex flex-col gap-6">
        {votingItems.length > 0 ? (
          votingItems.map((artwork) => (
            <VotingCard
              key={artwork.id}
              artwork={artwork}
              onVoteUp={handleVoteUp}
              onVoteDown={handleVoteDown}
              onDelete={handleDelete}
            />
          ))
        ) : (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
            <i className="fa-solid fa-spray-can text-[80px] text-accent-purple mb-6 drop-shadow-[0_0_20px_rgba(83,52,131,0.5)]"></i>
            <p className="font-inter text-[18px] text-text-muted">
              Ще немає робіт — будьте першим!
            </p>
            <Link
              to="/submit"
              className="mt-6 bg-accent-pink hover:brightness-110 text-white font-inter font-bold px-6 py-3 rounded-[4px] transition-colors"
            >
              Додати роботу
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
