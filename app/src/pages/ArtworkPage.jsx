import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import artworks from '../data/artworks';
import useLocalStorage from '../hooks/useLocalStorage';
import ARModal from '../components/ARModal';
import { useDemoPublish } from '../context/DemoPublishContext';

export default function ArtworkPage() {
  const { id } = useParams();
  const [submittedArtworks] = useLocalStorage('streetart-submissions', []);
  const [showAR, setShowAR] = useState(false);
  const { publishedArt } = useDemoPublish();

  // Find artwork in demo data, localStorage, or published demo art
  const allArtworks = [...artworks, ...submittedArtworks, ...(publishedArt ? [publishedArt] : [])];
  const artwork = allArtworks.find((a) => String(a.id) === String(id));

  if (!artwork) {
    return (
      <div className="max-w-[1200px] mx-auto px-6 py-20 text-center">
        <i className="fa-solid fa-ghost text-6xl text-accent-purple mb-6 block"></i>
        <h1 className="font-bebas text-4xl text-text-main mb-4">Роботу не знайдено</h1>
        <p className="text-text-muted mb-8">Робота, яку ви шукаєте, не існує або була видалена.</p>
        <Link to="/gallery" className="text-accent-pink hover:text-white transition-colors font-medium">
          <i className="fa-solid fa-arrow-left mr-2"></i> Назад до галереї
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-8">
      {/* Back link */}
      <div className="mb-8">
        <Link
          to="/gallery"
          className="text-text-muted hover:text-accent-pink text-sm font-medium transition-colors flex items-center gap-2"
        >
          <i className="fa-solid fa-arrow-left"></i> Назад до галереї
        </Link>
      </div>

      {/* Two Column Layout */}
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Left: Image */}
        <div className="w-full lg:w-[60%] relative group">
          <div className="relative w-full h-[60vh] lg:h-[80vh] rounded-[8px] overflow-hidden border border-surface shadow-[0_0_40px_rgba(15,52,96,0.3)]">
            <img
              className="w-full h-full object-cover"
              src={artwork.image}
              alt={artwork.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-60"></div>
          </div>
        </div>

        {/* Right: Info */}
        <div className="w-full lg:w-[40%] flex flex-col pt-4 lg:pt-12 lg:p-[32px]">
          <h1 className="font-bebas text-5xl lg:text-[64px] leading-[0.9] text-text-main tracking-wide mb-6 uppercase">
            {artwork.title}
          </h1>

          <div className="flex flex-col gap-3 mb-8">
            <div className="flex items-center gap-3 text-text-muted">
              <div className="w-8 h-8 rounded-full bg-surface overflow-hidden border border-surface/50">
                <img
                  src={artwork.avatar || 'https://zefirka.club/uploads/posts/2023-01/1673278327_1-zefirka-club-p-serii-chelovek-na-avu-1.png'}
                  alt="Artist"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-inter text-base">{artwork.author}</span>
            </div>

            <div className="flex items-center gap-2 text-text-muted text-sm">
              <i className="fa-solid fa-location-dot text-accent-pink"></i>
              <span>{artwork.city}</span>
            </div>
          </div>

          <div className="w-full h-[1px] bg-surface mb-8"></div>

          <div className="mb-10">
            <p className="font-inter text-base text-text-main leading-[1.6] opacity-90">
              {artwork.description}
            </p>
          </div>

          {/* View in AR button */}
          <button
            onClick={() => setShowAR(true)}
            className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-accent-purple to-accent-pink rounded-[4px] text-text-main font-inter font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:-translate-y-1 cursor-pointer"
          >
            <i className="fa-solid fa-cube text-lg group-hover:rotate-12 transition-transform"></i>
            <span>Переглянути в AR</span>
          </button>

          {/* Metadata grid */}
          <div className="mt-12 grid grid-cols-2 gap-6 p-6 rounded-[8px] bg-surface/20 border border-surface/50 backdrop-blur-sm">
            <div>
              <p className="text-xs text-text-muted uppercase tracking-widest mb-1">Техніка</p>
              <p className="text-sm text-text-main font-medium">{artwork.medium || 'Mixed Media'}</p>
            </div>
            <div>
              <p className="text-xs text-text-muted uppercase tracking-widest mb-1">Створено</p>
              <p className="text-sm text-text-main font-medium">{artwork.year || 'Unknown'}</p>
            </div>
            <div>
              <p className="text-xs text-text-muted uppercase tracking-widest mb-1">Статус</p>
              <p className={`text-sm font-medium flex items-center gap-2 ${
                artwork.status === 'Збережено' ? 'text-status-success' :
                artwork.status === 'Вигорає' ? 'text-accent-yellow' : 'text-text-main'
              }`}>
                <span className={`w-2 h-2 rounded-full ${
                  artwork.status === 'Збережено' ? 'bg-status-success' :
                  artwork.status === 'Вигорає' ? 'bg-accent-yellow' : 'bg-text-muted'
                }`}></span>
                {artwork.status || 'Невідомо'}
              </p>
            </div>
            <div>
              <p className="text-xs text-text-muted uppercase tracking-widest mb-1">Перегляди</p>
              <p className="text-sm text-text-main font-medium">{artwork.views || '0'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* About the Artist */}
      <div className="mt-32 mb-20 border-t border-surface pt-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-bebas text-4xl text-text-main mb-6 tracking-wide">Про автора</h2>
          <div className="w-16 h-16 rounded-full bg-surface mx-auto mb-6 overflow-hidden border-2 border-accent-purple">
            <img
              src={artwork.avatar || 'https://zefirka.club/uploads/posts/2023-01/1673278327_1-zefirka-club-p-serii-chelovek-na-avu-1.png'}
              alt="Artist"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="font-inter text-lg text-text-muted leading-relaxed mb-8">
            {artwork.author} — відома постать у підпільній сцені стріт-арту, відома поєднанням інноваційних концепцій з сирим міським середовищем. Їхня творчість кидає виклик межам між цифровим мистецтвом та фізичним розпадом, створюючи роботи, які резонують як з випадковими глядачами, так і з колекціонерами.
          </p>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-accent-pink hover:text-text-main transition-colors text-sm font-bold uppercase tracking-wider"
          >
            Переглянути більше робіт <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>
      </div>

      {/* AR Modal */}
      {showAR && <ARModal artwork={artwork} onClose={() => setShowAR(false)} />}
    </div>
  );
}
