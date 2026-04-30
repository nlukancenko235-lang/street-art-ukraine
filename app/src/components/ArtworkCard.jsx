import { Link } from 'react-router-dom';

export default function ArtworkCard({ artwork }) {
  return (
    <Link
      to={`/artwork/${artwork.id}`}
      className="art-card bg-surface rounded-[8px] overflow-hidden border border-white/5 backdrop-blur-sm group cursor-pointer block"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={artwork.image}
          alt={artwork.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Heart badge */}
        <div className="absolute top-3 right-3 bg-primary/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <i className="fa-solid fa-heart text-accent-pink text-xs"></i>
          <span className="text-xs font-medium text-text-main">{artwork.views}</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-bold text-text-main text-lg mb-1 truncate">{artwork.title}</h3>
        <div className="flex items-center justify-between">
          <p className="text-text-muted text-sm flex items-center gap-2">
            <i className="fa-solid fa-user-ninja text-xs opacity-70"></i>
            {artwork.author}
          </p>
          <p className="text-text-muted text-xs flex items-center gap-1">
            <i className="fa-solid fa-location-dot text-accent-pink/70"></i>
            {artwork.city}
          </p>
        </div>
        <div className="mt-4">
          <span className="inline-flex items-center font-inter font-bold text-[13px] text-accent-pink uppercase tracking-wider group-hover:gap-2 transition-all">
            ДЕТАЛЬНІШЕ
            <i className="fa-solid fa-arrow-right ml-2 text-[11px] transition-transform group-hover:translate-x-1"></i>
          </span>
        </div>
      </div>
    </Link>
  );
}
