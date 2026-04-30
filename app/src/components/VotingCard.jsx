export default function VotingCard({ artwork, onVoteUp, onVoteDown, onDelete }) {
  return (
    <article className="bg-surface/80 backdrop-blur-md rounded-[8px] p-5 flex flex-col md:flex-row gap-6 border border-white/5 transition-all duration-300 glow-hover relative overflow-hidden group">
      {/* Left accent bar */}
      <div className="absolute top-0 left-0 w-1 h-full bg-accent-pink opacity-0 group-hover:opacity-100 transition-opacity"></div>


      {/* Image */}
      <div className="w-full md:w-[200px] h-[150px] shrink-0 rounded-[4px] overflow-hidden bg-secondary">
        <img
          className="w-full h-full object-cover"
          src={artwork.image}
          alt={artwork.title}
        />
      </div>

      {/* Info */}
      <div className="flex flex-col flex-grow justify-between">
        <div>
          <div className="flex justify-between items-start mb-2 gap-2">
            <h2 className="font-inter font-semibold text-[18px] text-white">{artwork.title}</h2>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-inter text-text-muted bg-secondary px-2 py-1 rounded">
                @{artwork.author.replace(/\s+/g, '_').toLowerCase()}
              </span>
              {onDelete && (
                <button
                  onClick={() => onDelete(artwork.id)}
                  className="w-6 h-6 flex items-center justify-center rounded-full bg-primary/60 border border-white/10 text-text-muted hover:text-status-danger hover:border-status-danger/50 transition-all cursor-pointer"
                  title="Видалити"
                >
                  <i className="fa-solid fa-xmark text-xs"></i>
                </button>
              )}
            </div>
          </div>
          <p className="font-inter text-[14px] text-text-muted line-clamp-2">
            {artwork.description}
          </p>
        </div>

        {/* Vote buttons */}
        <div className="flex justify-end gap-3 mt-4 md:mt-0">
          <button
            onClick={() => onVoteUp(artwork.id)}
            className="flex items-center gap-2 bg-status-success hover:brightness-110 text-white font-inter font-bold text-[14px] px-4 py-2 rounded-[4px] transition-all shadow-[0_4px_14px_rgba(0,200,83,0.3)] cursor-pointer"
          >
            <i className="fa-solid fa-thumbs-up"></i>
            <span>{artwork.votesUp || 0}</span>
          </button>
          <button
            onClick={() => onVoteDown(artwork.id)}
            className="flex items-center gap-2 bg-status-danger hover:brightness-110 text-white font-inter font-bold text-[14px] px-4 py-2 rounded-[4px] transition-all shadow-[0_4px_14px_rgba(255,23,68,0.3)] cursor-pointer"
          >
            <i className="fa-solid fa-thumbs-down"></i>
            <span>{artwork.votesDown || 0}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
