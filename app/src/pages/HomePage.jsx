import { Link } from 'react-router-dom';
import ArtworkCard from '../components/ArtworkCard';
import artworks from '../data/artworks';

export default function HomePage() {
  const featured = artworks.slice(0, 6);
  const battleA = artworks[0];
  const battleB = artworks[2];

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1569017388730-020b5f80a004?w=2000&q=80"
            alt="Street Art Mural"
            className="w-full h-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary"></div>
        </div>

        <div className="relative z-10 max-w-[800px] mx-auto px-6 text-center flex flex-col items-center">
          <h1 className="font-bebas text-5xl md:text-6xl lg:text-[64px] leading-tight text-text-main mb-6 tracking-wide drop-shadow-lg">
            ВІДКРИЙ СТРІТ-АРТ <br />УКРАЇНИ
          </h1>
          <p className="text-text-muted text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
            Інтерактивна галерея найвідоміших муралів Києва, Львова, Одеси, Харкова та Дніпра
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto">
            <Link
              to="/gallery"
              className="btn-glow bg-accent-pink text-white font-semibold py-3 px-8 rounded-[4px] hover:brightness-110 transition-all text-center btn-shine"
            >
              Переглянути галерею
            </Link>
            <Link
              to="/map"
              className="border border-accent-pink text-accent-pink font-semibold py-3 px-8 rounded-[4px] hover:bg-accent-pink/10 transition-colors text-center backdrop-blur-sm"
            >
              Відкрити мапу
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Works */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">
        <div className="mb-12">
          <h2 className="font-bebas text-4xl text-text-main tracking-wider inline-block relative pb-2">
            ОБРАНІ РОБОТИ
            <span className="absolute bottom-0 left-0 w-1/2 h-1 bg-accent-pink shadow-[0_0_10px_rgba(233,69,96,0.8)]"></span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featured.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/gallery"
            className="inline-block border border-white/20 text-text-main font-medium py-2 px-6 rounded-[4px] hover:bg-white/5 transition-colors"
          >
            Переглянути всі роботи
          </Link>
        </div>
      </section>

      {/* Voting Preview — Battle of the Week */}
      <section className="bg-secondary/50 border-y border-white/5 py-20 relative overflow-hidden">
        <div className="absolute -right-40 -top-40 w-96 h-96 bg-accent-purple/20 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute -left-40 -bottom-40 w-96 h-96 bg-accent-pink/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <div>
              <h2 className="font-bebas text-4xl text-text-main tracking-wider inline-block relative pb-2 mb-2">
                БАТЛ ТИЖНЯ
                <span className="absolute bottom-0 left-0 w-1/2 h-1 bg-accent-yellow shadow-[0_0_10px_rgba(245,197,24,0.8)]"></span>
              </h2>
              <p className="text-text-muted max-w-xl">
                Голосуйте за улюблену роботу, щоб вона потрапила на головну мапу. Спільнота вирішує, що залишається.
              </p>
            </div>
            <Link
              to="/voting"
              className="btn-glow bg-surface border border-accent-purple/50 text-white font-medium py-2 px-6 rounded-[4px] hover:bg-surface/80 transition-colors flex items-center gap-2"
            >
              Усі батли <i className="fa-solid fa-arrow-right text-sm"></i>
            </Link>
          </div>

          <div className="bg-surface/40 backdrop-blur-md rounded-[12px] border border-white/10 p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-10">
            {/* Contender A */}
            <div className="w-full md:w-2/5 aspect-[4/3] rounded-[8px] overflow-hidden relative group">
              <img src={battleA.image} alt={battleA.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="bg-status-success text-white font-bold py-2 px-6 rounded-[4px] shadow-[0_0_15px_rgba(0,200,83,0.5)] hover:scale-105 transition-transform cursor-pointer">
                  ГОЛОСУВАТИ ЗА ЦЕ
                </button>
              </div>
              <div className="absolute bottom-3 left-3 bg-primary/80 backdrop-blur-sm rounded px-2 py-1">
                <span className="text-sm font-bold text-text-main">{battleA.title}</span>
              </div>
            </div>

            {/* VS */}
            <div className="flex flex-col items-center justify-center py-4">
              <span className="font-bebas text-5xl text-accent-yellow drop-shadow-[0_0_10px_rgba(245,197,24,0.5)]">VS</span>
              <div className="flex items-center gap-2 mt-4 text-sm font-medium">
                <span className="text-status-success">54%</span>
                <div className="w-24 h-2 bg-black/50 rounded-full overflow-hidden flex">
                  <div className="h-full bg-status-success" style={{ width: '54%' }}></div>
                  <div className="h-full bg-status-danger" style={{ width: '46%' }}></div>
                </div>
                <span className="text-status-danger">46%</span>
              </div>
            </div>

            {/* Contender B */}
            <div className="w-full md:w-2/5 aspect-[4/3] rounded-[8px] overflow-hidden relative group">
              <img src={battleB.image} alt={battleB.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="bg-status-danger text-white font-bold py-2 px-6 rounded-[4px] shadow-[0_0_15px_rgba(255,23,68,0.5)] hover:scale-105 transition-transform cursor-pointer">
                  ГОЛОСУВАТИ ЗА ЦЕ
                </button>
              </div>
              <div className="absolute bottom-3 left-3 bg-primary/80 backdrop-blur-sm rounded px-2 py-1">
                <span className="text-sm font-bold text-text-main">{battleB.title}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
