@import "tailwindcss";
@import "leaflet/dist/leaflet.css";

@theme {
  --color-primary: #1A1A2E;
  --color-secondary: #16213E;
  --color-surface: #0F3460;
  --color-accent-pink: #E94560;
  --color-accent-purple: #533483;
  --color-accent-yellow: #F5C518;
  --color-text-main: #EAEAEA;
  --color-text-muted: #A0A0B0;
  --color-status-success: #00C853;
  --color-status-danger: #FF1744;

  --font-bebas: "Bebas Neue", sans-serif;
  --font-inter: "Inter", sans-serif;
}

/* Base styles */

body {
  margin: 0;
  padding: 0;
  background-color: var(--color-primary);
  color: var(--color-text-main);
  font-family: var(--font-inter);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Noise overlay */
.noise-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 50;
  opacity: 0.03;
  background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E');
}

/* Nav link underline animation */
.nav-link-animated {
  position: relative;
  text-transform: uppercase;
  font-size: 14px;
  color: var(--color-text-muted);
  transition: color 0.3s ease;
  letter-spacing: 0.05em;
  font-weight: 500;
}

.nav-link-animated:hover {
  color: var(--color-text-main);
}

.nav-link-animated::after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: -4px;
  left: 0;
  background-color: var(--color-accent-pink);
  transition: width 0.3s ease;
  box-shadow: 0 0 8px rgba(233, 69, 96, 0.6);
}

.nav-link-animated:hover::after {
  width: 100%;
}

.nav-link-animated.active {
  color: var(--color-accent-pink);
}

.nav-link-animated.active::after {
  width: 100%;
}

/* Art card hover effects */
.art-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.art-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 25px -5px rgba(233, 69, 96, 0.15), 0 8px 10px -6px rgba(233, 69, 96, 0.1);
}

/* Glow hover for voting cards */
.glow-hover {
  transition: all 0.3s ease;
}

.glow-hover:hover {
  box-shadow: 0 0 20px rgba(233, 69, 96, 0.4);
  transform: translateY(-4px);
}

/* Input focus glow */
.input-glow:focus {
  box-shadow: 0 0 15px rgba(233, 69, 96, 0.3);
}

/* Button glow */
.btn-glow {
  box-shadow: 0 0 15px rgba(233, 69, 96, 0.4);
  transition: all 0.3s ease;
}

.btn-glow:hover {
  box-shadow: 0 0 25px rgba(233, 69, 96, 0.6);
  transform: translateY(-1px);
}

/* Button shine animation */
.btn-shine {
  position: relative;
  overflow: hidden;
}

.btn-shine::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transform: skewX(-15deg);
  transition: left 0.7s ease;
}

.btn-shine:hover::after {
  left: 100%;
}

/* Glass card */
.glass-card {
  background: rgba(15, 52, 96, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

/* Map container */
.map-container {
  height: calc(100vh - 280px);
  min-height: 500px;
}

@media (max-width: 768px) {
  .map-container {
    height: 60vh;
    min-height: 400px;
  }
}

/* Marker glow animation */
@keyframes pulse-glow {
  0% {
    box-shadow: 0 0 10px #E94560, 0 0 20px #E94560;
  }

  50% {
    box-shadow: 0 0 15px #E94560, 0 0 30px #E94560;
  }

  100% {
    box-shadow: 0 0 10px #E94560, 0 0 20px #E94560;
  }
}

.marker-glow {
  box-shadow: 0 0 10px #E94560, 0 0 20px #E94560, inset 0 0 10px #E94560;
  animation: pulse-glow 2s infinite;
}

/* Leaflet overrides for dark theme */
.leaflet-container {
  background: #0a0a14 !important;
}

.leaflet-popup-content-wrapper {
  background: rgba(15, 52, 96, 0.95) !important;
  border: 1px solid rgba(233, 69, 96, 0.4) !important;
  border-radius: 8px !important;
  box-shadow: 0 0 20px rgba(233, 69, 96, 0.15) !important;
  color: var(--color-text-main) !important;
  padding: 0 !important;
}

.leaflet-popup-tip {
  background: rgba(15, 52, 96, 0.95) !important;
  border: 1px solid rgba(233, 69, 96, 0.4) !important;
}

.leaflet-popup-close-button {
  color: var(--color-text-muted) !important;
}

.leaflet-popup-close-button:hover {
  color: var(--color-accent-pink) !important;
}

/* Neon border */
.neon-border {
  border-bottom: 4px solid var(--color-accent-pink);
  box-shadow: 0 4px 15px -3px rgba(233, 69, 96, 0.4);
}

/* Scrollbar styling */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--color-primary);
}

::-webkit-scrollbar-thumb {
  background: var(--color-surface);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--color-accent-purple);
}

/* AR modal animation */
.ar-modal-enter {
  animation: fadeIn 0.3s ease forwards;
}

.ar-modal-exit {
  animation: fadeOut 0.3s ease forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes fadeOut {
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
  }
}