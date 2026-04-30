import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DemoPublishProvider } from './context/DemoPublishContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import GalleryPage from './pages/GalleryPage';
import ArtworkPage from './pages/ArtworkPage';
import MapPage from './pages/MapPage';
import SubmitPage from './pages/SubmitPage';
import VotingPage from './pages/VotingPage';
import ScrollToTop from './context/ScrollToTop';

export default function App() {
  return (
    <DemoPublishProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="artwork/:id" element={<ArtworkPage />} />
            <Route path="map" element={<MapPage />} />
            <Route path="submit" element={<SubmitPage />} />
            <Route path="voting" element={<VotingPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DemoPublishProvider>
  );
}
