import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-secondary border-t border-white/5 mt-auto relative z-10">
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-accent-pink rounded-md flex items-center justify-center transform -rotate-6 shadow-[0_0_15px_rgba(233,69,96,0.5)]">
                <i className="fa-solid fa-spray-can text-white text-sm transform rotate-6"></i>
              </div>
              <span className="font-bebas text-2xl tracking-wider text-white">
                STREET ART<span className="text-accent-pink"> UKRAINE</span>
              </span>
            </Link>
            <p className="text-text-muted text-sm max-w-md mb-6 font-inter">
              Документуємо ефемерну красу українського стріт-арту. Відкривайте, голосуйте та зберігайте мурали з усіх куточків України.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-text-muted hover:text-white hover:bg-accent-pink transition-all">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-text-muted hover:text-white hover:bg-accent-pink transition-all">
                <i className="fa-brands fa-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-text-muted hover:text-white hover:bg-accent-pink transition-all">
                <i className="fa-brands fa-discord"></i>
              </a>
            </div>
          </div>

          {/* Explore column */}
          <div>
            <h4 className="font-bebas text-xl text-white tracking-wide mb-4">Дослідити</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/gallery" className="text-text-muted hover:text-accent-pink text-sm transition-colors">Останні роботи</Link></li>
              <li><Link to="/gallery" className="text-text-muted hover:text-accent-pink text-sm transition-colors">Обрані автори</Link></li>
              <li><Link to="/map" className="text-text-muted hover:text-accent-pink text-sm transition-colors">Інтерактивна мапа</Link></li>
              <li><Link to="/voting" className="text-text-muted hover:text-accent-pink text-sm transition-colors">Голосування спільноти</Link></li>
            </ul>
          </div>

          {/* Community column */}
          <div>
            <h4 className="font-bebas text-xl text-white tracking-wide mb-4">Спільнота</h4>
            <ul className="flex flex-col gap-2">
              <li><Link to="/submit" className="text-text-muted hover:text-accent-pink text-sm transition-colors">Додати роботу</Link></li>
              <li><a href="#" className="text-text-muted hover:text-accent-pink text-sm transition-colors">Правила</a></li>
              <li><Link to="/voting" className="text-text-muted hover:text-accent-pink text-sm transition-colors">Система голосування</Link></li>
              <li><a href="#" className="text-text-muted hover:text-accent-pink text-sm transition-colors">Зв'язатися з нами</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-surface flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-xs">© 2025 Street Art Ukraine — Дипломний проєкт</p>
          <div className="flex gap-4 text-xs text-text-muted">
            <a href="#" className="hover:text-white transition-colors">Політика конфіденційності</a>
            <a href="#" className="hover:text-white transition-colors">Умови використання</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
