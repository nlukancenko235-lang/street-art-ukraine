import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Noise overlay */}
      <div className="noise-overlay"></div>

      <Navbar />

      <main className="flex-grow pt-20 relative z-10">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
