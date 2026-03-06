'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { Shield, Star, Users, Trophy } from 'lucide-react';
import BackgroundDecoration from '../Global/BackgroundDecoration';
import styles from '../Banner/Banner.module.css';

export default function AboutUs() {
  const statsRef   = useRef(null);
  const statsInView = useInView(statsRef, { once: true });

  const [activeUsers,    setActiveUsers]    = useState(0);
  const [goodReviews,    setGoodReviews]    = useState(0);
  const [carsAvailable,  setCarsAvailable]  = useState(0);
  const [years,          setYears]          = useState(0);

  const animateNumber = (setter: (v: number) => void, target: number) => {
    const increment = target / (2000 / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { setter(target); clearInterval(timer); }
      else setter(Math.floor(current));
    }, 16);
  };

  useEffect(() => {
    if (statsInView) {
      setTimeout(() => animateNumber(setActiveUsers,   180), 100);
      setTimeout(() => animateNumber(setGoodReviews,    12), 250);
      setTimeout(() => animateNumber(setCarsAvailable,  48), 400);
      setTimeout(() => animateNumber(setYears,           5), 550);
    }
  }, [statsInView]);

  const statItems = [
    { value: `${activeUsers}K+`,   label: 'ACTIVE USERS',     Icon: Users,  color: '#5161ce' },
    { value: `${goodReviews}K+`,   label: 'GOOD REVIEWS',     Icon: Star,   color: '#7c85e6' },
    { value: `${carsAvailable}K+`, label: 'CARS AVAILABLE',   Icon: Shield, color: '#5161ce' },
    { value: `${years}+`,          label: 'YEARS EXPERIENCE', Icon: Trophy, color: '#7c85e6' },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section className="relative bg-white overflow-hidden py-20 px-4 sm:px-10 lg:px-16"
      /* top padding accommodates the pick-up form that sticks out of hero */
      style={{ paddingTop: '110px' }}
    >
      {/* Same decorative circles as TopCars / PremiumFeatures */}
      <BackgroundDecoration />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* ── Large screens: car LEFT, content RIGHT (same row) ── */}
        {/* ── Mobile: stacked ── */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

          {/* ── Car with mask-image (left column) ── */}
          <motion.div
            className="w-full lg:w-[52%] flex justify-center relative"
            initial={{ opacity: 0, scale: 0.94, x: -24 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
          >
            {/* Glow behind car */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse 70% 60% at 50% 55%, rgba(81,97,206,0.12) 0%, transparent 75%)',
                filter: 'blur(28px)',
              }}
            />
            <Image
              src="/assets/Cars/car-bg.png"
              alt="Premium rental car"
              width={740}
              height={460}
              priority
              style={{
                width: '100%',
                maxWidth: '640px',
                height: 'auto',
                objectFit: 'contain',
                WebkitMaskImage: "url('/assets/Cars/splash.png')",
                maskImage: "url('/assets/Cars/splash.png')",
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
                WebkitMaskSize: '140% 140%',
                maskSize: '140% 140%',
                filter: 'drop-shadow(0 18px 36px rgba(81,97,206,0.16))',
              }}
            />
          </motion.div>

          {/* ── Content column (right) ── */}
          <motion.div
            className="w-full lg:w-[48%]"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.25 }}
          >
            {/* Section label */}
            <motion.span className={styles.tagline} variants={fadeUp}
              style={{ animationDelay: '0s', animation: 'none', opacity: 1, transform: 'none' }}>
              About Us
            </motion.span>

            {/* Heading — original dark gradient + blue accent + underline */}
            <motion.h2 className={styles.heading} variants={fadeUp}
              style={{ animationDelay: '0s', animation: 'none', opacity: 1, transform: 'none' }}>
              Your Trusted{' '}
              <span className={styles.accentText}>Car Rental</span>
              {' '}Partner
            </motion.h2>

            <motion.p className="text-gray-500 leading-relaxed mb-4 text-base" variants={fadeUp}>
              Since 2026, we've been transforming the car rental industry by combining
              cutting-edge technology with personalized service. Our diverse fleet spans
              economy to luxury, ensuring there's a perfect match for every journey.
            </motion.p>
            <motion.p className="text-gray-500 leading-relaxed mb-7 text-base" variants={fadeUp}>
              With 20+ city locations and partnerships with the world's leading automotive
              brands, we deliver seamless, transparent, and memorable rental experiences.
            </motion.p>

            {/* Feature bullets */}
            <motion.div className="flex flex-col gap-3 mb-9" variants={fadeUp}>
              {[
                'Full insurance coverage on every vehicle',
                '24/7 customer support & roadside assistance',
                'Free delivery to your preferred location',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg,#5161ce,#7c85e6)' }}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.6"
                        strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-gray-600 text-sm font-medium">{item}</span>
                </div>
              ))}
            </motion.div>

            {/* Stats 2×2 */}
            <motion.div
              ref={statsRef}
              className="grid grid-cols-2 gap-4"
              variants={fadeUp}
            >
              {statItems.map(({ value, label, Icon, color }, i) => (
                <motion.div
                  key={i}
                  className="relative p-5 rounded-2xl overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, rgba(81,97,206,0.05) 0%, rgba(124,133,230,0.08) 100%)',
                    border: '1px solid rgba(81,97,206,0.12)',
                  }}
                  whileHover={{ y: -4, boxShadow: '0 10px 28px rgba(81,97,206,0.14)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg,#5161ce,#7c85e6)' }}
                    >
                      <Icon size={16} color="#fff" />
                    </div>
                    <div>
                      <div className="text-2xl font-extrabold mb-0.5" style={{ color, letterSpacing: '-0.5px' }}>
                        {value}
                      </div>
                      <div className="text-xs font-bold tracking-widest text-gray-400">{label}</div>
                    </div>
                  </div>
                  <div
                    className="absolute bottom-2 right-2 w-7 h-7 rounded-full opacity-20 pointer-events-none"
                    style={{ background: color, filter: 'blur(8px)' }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
