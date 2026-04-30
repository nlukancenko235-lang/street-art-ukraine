import { useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import PageTitle from '../components/PageTitle';
import artworks from '../data/artworks';
import { useDemoPublish } from '../context/DemoPublishContext';

// Custom pink marker icon
const createPinkIcon = () => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: 14px;
      height: 14px;
      background: #E94560;
      border-radius: 50%;
      border: 2px solid #1A1A2E;
      box-shadow: 0 0 10px #E94560, 0 0 20px #E94560;
      animation: pulse-glow 2s infinite;
    "></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
    popupAnchor: [0, -10],
  });
};

// Gold marker for the newly published demo artwork
const createGoldIcon = () => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: 18px;
      height: 18px;
      background: #F5C518;
      border-radius: 50%;
      border: 2px solid #1A1A2E;
      box-shadow: 0 0 12px #F5C518, 0 0 25px #F5C518;
      animation: pulse-glow 1.5s infinite;
    "></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
    popupAnchor: [0, -12],
  });
};

export default function MapPage() {
  const pinkIcon = useMemo(() => createPinkIcon(), []);
  const goldIcon = useMemo(() => createGoldIcon(), []);
  const { publishedArt } = useDemoPublish();

  // Center on Ukraine
  const center = [48.3794, 31.1656];

  const allArtworks = [
    ...artworks,
    ...(publishedArt ? [publishedArt] : []),
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-8">
      <PageTitle title="МАПА" subtitle="Відкрийте міські шедеври по всій Україні." />

      {/* Map container */}
      <div className="relative w-full rounded-[8px] border border-surface overflow-hidden shadow-2xl map-container">
        <MapContainer
          center={center}
          zoom={6}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />

          {allArtworks.map((artwork) => (
            <Marker
              key={artwork.id}
              position={[artwork.lat, artwork.lng]}
              icon={artwork.id === 'demo-palyanytsia' ? goldIcon : pinkIcon}
            >
              <Popup>
                <div className="flex gap-3 items-start p-2 min-w-[200px]">
                  <div className="w-16 h-16 rounded-[4px] overflow-hidden flex-shrink-0 border border-surface">
                    <img
                      src={artwork.image}
                      alt={artwork.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-between h-16 w-full">
                    <div>
                      <h3 className="font-bold text-[14px] text-white leading-tight truncate">{artwork.title}</h3>
                      <p className="text-[12px] text-text-muted mt-0.5">{artwork.city}</p>
                    </div>
                    <Link
                      to={`/artwork/${artwork.id}`}
                      className="text-[12px] font-medium text-accent-pink hover:text-white transition-colors flex items-center gap-1 group"
                    >
                      Детальніше <i className="fa-solid fa-arrow-right text-[10px] transform group-hover:translate-x-1 transition-transform"></i>
                    </Link>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Hint text */}
      <div className="mt-4 text-center">
        <p className="font-inter text-[14px] text-text-muted">
          Натисніть на маркер, щоб побачити деталі
        </p>
      </div>
    </div>
  );
}
