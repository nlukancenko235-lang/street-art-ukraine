import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/gallery', label: 'Галерея' },
    { to: '/map', label: 'Мапа' },
    { to: '/submit', label: 'Додати роботу' },
    { to: '/voting', label: 'Голосування' },
  ];

  return (
    <header className="fixed top-0 w-full z-40 bg-primary/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-bebas text-3xl tracking-wider text-text-main flex items-center gap-2">
          <i className="fa-solid fa-spray-can text-accent-pink"></i>
          STREET ART<span className="text-accent-pink"> UKRAINE</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-link-animated font-medium tracking-wide ${isActive ? 'active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-text-main hover:text-accent-pink transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Відкрити меню"
        >
          <i className={`fa-solid ${mobileOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-secondary/95 backdrop-blur-lg border-b border-surface">
          <nav className="flex flex-col px-6 py-4 gap-4">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium uppercase tracking-widest transition-colors ${
                    isActive ? 'text-accent-pink' : 'text-text-muted hover:text-text-main'
                  }`
                }
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
