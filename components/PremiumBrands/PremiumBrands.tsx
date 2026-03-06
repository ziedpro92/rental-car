'use client';

import React from 'react';
import { motion } from 'framer-motion';
import BackgroundDecoration from '../Global/BackgroundDecoration';
import styles from '../Banner/Banner.module.css';

/* ── Inline SVG brand logos ── */
const ToyotaLogo = () => (
  <svg viewBox="0 0 60 38" width="56" height="36" fill="none">
    <ellipse cx="30" cy="19" rx="28" ry="13" stroke="#cc0000" strokeWidth="2.5"/>
    <ellipse cx="22" cy="19" rx="10" ry="13" stroke="#cc0000" strokeWidth="2.5"/>
    <ellipse cx="38" cy="19" rx="10" ry="13" stroke="#cc0000" strokeWidth="2.5"/>
  </svg>
);

const BmwLogo = () => (
  <svg viewBox="0 0 44 44" width="44" height="44" fill="none">
    <circle cx="22" cy="22" r="20" stroke="#1c69d4" strokeWidth="2.5"/>
    <path d="M22 2 A20 20 0 0 1 42 22 L22 22 Z" fill="#1c69d4"/>
    <path d="M22 42 A20 20 0 0 1 2 22 L22 22 Z" fill="#1c69d4"/>
    <path d="M42 22 A20 20 0 0 1 22 42 L22 22 Z" fill="white"/>
    <path d="M2 22 A20 20 0 0 1 22 2 L22 22 Z" fill="white"/>
    <circle cx="22" cy="22" r="7" fill="white" stroke="#1c69d4" strokeWidth="2"/>
  </svg>
);

const MercedesLogo = () => (
  <svg viewBox="0 0 44 44" width="44" height="44" fill="none">
    <circle cx="22" cy="22" r="20" stroke="#888" strokeWidth="2.5"/>
    <circle cx="22" cy="22" r="14" stroke="#888" strokeWidth="1.2"/>
    <line x1="22" y1="8" x2="22" y2="22" stroke="#888" strokeWidth="2.2" strokeLinecap="round"/>
    <line x1="22" y1="22" x2="34" y2="30" stroke="#888" strokeWidth="2.2" strokeLinecap="round"/>
    <line x1="22" y1="22" x2="10" y2="30" stroke="#888" strokeWidth="2.2" strokeLinecap="round"/>
  </svg>
);

const AudiLogo = () => (
  <svg viewBox="0 0 100 26" width="90" height="26" fill="none">
    <circle cx="13" cy="13" r="11" stroke="#888" strokeWidth="2.5"/>
    <circle cx="36" cy="13" r="11" stroke="#888" strokeWidth="2.5"/>
    <circle cx="59" cy="13" r="11" stroke="#888" strokeWidth="2.5"/>
    <circle cx="82" cy="13" r="11" stroke="#888" strokeWidth="2.5"/>
  </svg>
);

const TeslaLogo = () => (
  <svg viewBox="0 0 44 44" width="44" height="44" fill="none">
    <rect x="2" y="2" width="40" height="40" rx="8" fill="#cc0000"/>
    <path d="M10 14 Q22 14 34 14 M22 14 L22 36 M10 14 Q10 11 22 10 Q34 11 34 14"
      stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PorscheLogo = () => (
  <svg viewBox="0 0 44 44" width="44" height="44" fill="none">
    <rect x="2" y="2" width="40" height="40" rx="4" fill="none" stroke="#8B6914" strokeWidth="2"/>
    <path d="M22 4 L22 40 M4 22 L40 22" stroke="#8B6914" strokeWidth="1.2"/>
    <path d="M14 8 L30 8 L30 16 C30 20 26 24 22 24 C18 24 14 20 14 16 Z"
      stroke="#8B6914" strokeWidth="2" fill="none"/>
    <circle cx="22" cy="12" r="4" fill="#8B6914" opacity="0.5"/>
  </svg>
);

const VolkswagenLogo = () => (
  <svg viewBox="0 0 44 44" width="44" height="44" fill="none">
    <circle cx="22" cy="22" r="20" fill="#1a3a6b" stroke="#1a3a6b" strokeWidth="2"/>
    <circle cx="22" cy="22" r="13" fill="none" stroke="white" strokeWidth="1.5"/>
    <path d="M15 13 L22 32 L29 13" stroke="white" strokeWidth="2.2"
      strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    <path d="M11 20 L22 20 L33 20" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
  </svg>
);

const HondaLogo = () => (
  <svg viewBox="0 0 44 44" width="44" height="44" fill="none">
    <rect x="2" y="8" width="40" height="28" rx="6" fill="#cc0000"/>
    <path d="M14 14 L14 30 M30 14 L30 30 M14 22 L30 22"
      stroke="white" strokeWidth="3" strokeLinecap="round"/>
  </svg>
);

const FordLogo = () => (
  <svg viewBox="0 0 70 34" width="68" height="34" fill="none">
    <ellipse cx="35" cy="17" rx="33" ry="15" fill="#003399"/>
    <text x="35" y="22" textAnchor="middle" fontSize="14" fontWeight="bold"
      fontFamily="serif" fontStyle="italic" fill="white">Ford</text>
  </svg>
);

const LamborghiniLogo = () => (
  <svg viewBox="0 0 44 44" width="44" height="44" fill="none">
    <polygon points="22,2 42,42 2,42" fill="none" stroke="#c8a400" strokeWidth="2.5"/>
    <path d="M22 14 L28 30 L22 26 L16 30 Z" fill="#c8a400"/>
  </svg>
);

const brands = [
  { name: 'Toyota',      Logo: ToyotaLogo,      tagline: 'Reliable & Affordable' },
  { name: 'BMW',         Logo: BmwLogo,          tagline: 'Sheer Driving Pleasure' },
  { name: 'Mercedes',    Logo: MercedesLogo,     tagline: 'The Best or Nothing' },
  { name: 'Audi',        Logo: AudiLogo,         tagline: 'Vorsprung durch Technik' },
  { name: 'Tesla',       Logo: TeslaLogo,        tagline: 'Electric Excellence' },
  { name: 'Porsche',     Logo: PorscheLogo,      tagline: 'Engineered for Legends' },
  { name: 'Volkswagen',  Logo: VolkswagenLogo,   tagline: 'Das Auto' },
  { name: 'Honda',       Logo: HondaLogo,        tagline: 'The Power of Dreams' },
  { name: 'Ford',        Logo: FordLogo,         tagline: 'Built Ford Tough' },
  { name: 'Lamborghini', Logo: LamborghiniLogo,  tagline: 'Pure Performance' },
];

const tickerItems = [...brands, ...brands, ...brands, ...brands];

const BrandCard = ({ name, Logo, tagline }: { name: string; Logo: React.FC; tagline: string }) => (
  <div
    className="flex flex-col items-center gap-3 px-8 py-6 rounded-2xl flex-shrink-0 cursor-pointer"
    style={{
      background: 'linear-gradient(135deg, rgba(81,97,206,0.06) 0%, rgba(124,133,230,0.1) 100%)',
      border: '1px solid rgba(81,97,206,0.14)',
      transition: 'all 0.28s ease',
      minWidth: '164px',
    }}
  >
    <div className="flex items-center justify-center h-12">
      <Logo />
    </div>
    <div className="text-center">
      <p className="font-bold text-gray-800 text-sm whitespace-nowrap" style={{ letterSpacing: '-0.01em' }}>
        {name}
      </p>
      <p className="text-gray-400 text-xs whitespace-nowrap mt-0.5">{tagline}</p>
    </div>
  </div>
);

export default function PremiumBrands() {
  return (
    <section className="relative bg-white overflow-hidden py-20">
      <BackgroundDecoration />

      {/* ── Header — same style as TopCars / Most Taken Cars ── */}
      <motion.div
        className="relative z-10 text-center px-6 mb-12"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.6 }}
      >
        <span className={styles.tagline} style={{ animation: 'none', opacity: 1, transform: 'none' }}>
          Premium Brands
        </span>
        <h2 className={styles.heading} style={{ animation: 'none', opacity: 1, transform: 'none' }}>
          World-Class <span className={styles.accentText}>Brands</span>
        </h2>
        <p className={styles.subheadingCentered}>
          Choose from an exclusive fleet featuring the world&apos;s most prestigious automotive manufacturers.
        </p>
      </motion.div>

      {/* ── Ticker rows — constrained to 70% on large screens ── */}
      <div className="relative z-10 w-full lg:w-[70%] mx-auto">

        {/* Row 1 – left to right */}
        <div className="relative overflow-hidden mb-4">
          <div
            className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(90deg, white, transparent)' }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(-90deg, white, transparent)' }}
          />
          <div
            className="flex gap-4"
            style={{ animation: 'tickerLTR 36s linear infinite', width: 'max-content' }}
          >
            {tickerItems.map((brand, i) => (
              <BrandCard key={`a-${i}`} {...brand} />
            ))}
          </div>
        </div>

        {/* Row 2 – right to left */}
        <div className="relative overflow-hidden">
          <div
            className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(90deg, white, transparent)' }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(-90deg, white, transparent)' }}
          />
          <div
            className="flex gap-4"
            style={{ animation: 'tickerRTL 42s linear infinite', width: 'max-content' }}
          >
            {[...tickerItems].reverse().map((brand, i) => (
              <BrandCard key={`b-${i}`} {...brand} />
            ))}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes tickerLTR {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-25%); }
        }
        @keyframes tickerRTL {
          0%   { transform: translateX(-25%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}
