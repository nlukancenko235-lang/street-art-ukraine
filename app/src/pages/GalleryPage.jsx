import { motion, AnimatePresence } from 'framer-motion';
import ArtworkCard from '../components/ArtworkCard';
import PageTitle from '../components/PageTitle';
import artworks from '../data/artworks';
import useLocalStorage from '../hooks/useLocalStorage';
import { useDemoPublish } from '../context/DemoPublishContext';

export default function GalleryPage() {
  const [submittedArtworks] = useLocalStorage('streetart-submissions', []);
  const { publishedArt } = useDemoPublish();

  // Combine demo artworks with approved localStorage submissions + demo published art
  const approvedSubmissions = submittedArtworks.filter(a => a.status !== 'voting');
  const allArtworks = [
    ...artworks,
    ...approvedSubmissions,
    ...(publishedArt ? [publishedArt] : []),
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12">
      <PageTitle title="ГАЛЕРЕЯ" subtitle="Досліджуйте міські шедеври з усієї України." />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {allArtworks.map((artwork) => (
            <motion.div
              key={artwork.id}
              layout
              initial={artwork.id === 'demo-palyanytsia' ? { opacity: 0, scale: 0.6 } : false}
              animate={{ opacity: 1, scale: 1 }}
              transition={
                artwork.id === 'demo-palyanytsia'
                  ? { type: 'spring', stiffness: 200, damping: 20, duration: 0.6 }
                  : { duration: 0 }
              }
              className={artwork.id === 'demo-palyanytsia' ? 'relative' : ''}
            >
              {/* Glow ring for newly published artwork */}
              {artwork.id === 'demo-palyanytsia' && (
                <div className="absolute -inset-1 rounded-[12px] bg-gradient-to-r from-accent-pink via-accent-purple to-accent-pink opacity-60 blur-sm animate-pulse pointer-events-none z-0" />
              )}
              <div className="relative z-10">
                <ArtworkCard artwork={artwork} />
              </div>
              {/* "NEW" badge */}
              {artwork.id === 'demo-palyanytsia' && (
                <div className="absolute top-4 left-4 z-20 bg-accent-pink text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-[0_0_15px_rgba(233,69,96,0.6)]">
                  <i className="fa-solid fa-sparkles mr-1" />
                  Щойно опубліковано
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
