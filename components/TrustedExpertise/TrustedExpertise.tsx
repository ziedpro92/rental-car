'use client';

import React, { useRef, useEffect } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import {
  Shield, Clock, Award, HeartHandshake, Wrench, Globe,
} from 'lucide-react';

const expertiseItems = [
  {
    Icon: Shield,
    title: 'Certified Safety Standards',
    description:
      'Every vehicle in our fleet undergoes rigorous safety inspections and meets international certification standards — ensuring your peace of mind on every journey.',
    stat: 'ISO 9001 Certified',
  },
  {
    Icon: Clock,
    title: '24/7 Dedicated Support',
    description:
      'Our expert team is available around the clock to assist with bookings, emergencies, and everything in between — in multiple languages.',
    stat: '< 3 min response time',
  },
  {
    Icon: Award,
    title: 'Award-Winning Service',
    description:
      'Recognized as the region\'s top-rated car rental service for three consecutive years, backed by over 12,000 verified customer reviews.',
    stat: '#1 Rated 3 Years Running',
  },
  {
    Icon: Wrench,
    title: 'Expert Fleet Maintenance',
    description:
      'A dedicated team of certified mechanics maintains our vehicles to peak condition, with full service history documented for every car.',
    stat: '100% Serviced Fleet',
  },
  {
    Icon: Globe,
    title: 'Nationwide Coverage',
    description:
      'From city centres to remote regions — our 20+ pickup locations and free delivery service means we meet you wherever you need us.',
    stat: '20+ Locations',
  },
  {
    Icon: HeartHandshake,
    title: 'Transparent Pricing',
    description:
      'No hidden fees, no surprises. Our pricing is fully transparent with all-inclusive rates that cover insurance, delivery, and support.',
    stat: '0 Hidden Fees',
  },
];

export default function TrustedExpertise() {
  const sectionRef = useRef(null);
  const sectionInView = useInView(sectionRef, { once: false, amount: 0.25 });
  const controls = useAnimation();

  useEffect(() => {
    if (sectionInView) controls.start('visible');
  }, [sectionInView, controls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 36, scale: 0.96 },
    visible: {
      opacity: 1, y: 0, scale: 1,
      transition: { type: 'spring', stiffness: 90, damping: 18 },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background image with parallax feel */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=1920')",
        }}
        initial={{ scale: 1.08 }}
        animate={{ scale: [1.08, 1.04, 1.08] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Dark overlay matching site gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(5,8,30,0.92) 0%, rgba(30,40,100,0.88) 50%, rgba(5,8,30,0.9) 100%)',
        }}
      />

      {/* Ambient glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-20 -left-20 w-96 h-96 rounded-full blur-3xl"
          style={{ background: 'rgba(81,97,206,0.2)' }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-80 h-80 rounded-full blur-2xl"
          style={{ background: 'rgba(124,133,230,0.15)' }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20">
        {/* Header */}
        <motion.div
          ref={sectionRef}
          className="text-center mb-16 max-w-3xl mx-auto"
          variants={headerVariants}
          initial="hidden"
          animate={controls}
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          <motion.div
            className="inline-block px-4 py-2 bg-white/15 backdrop-blur-sm rounded-full text-sm font-semibold mb-6 text-white"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            Our Expertise
          </motion.div>

          <h2
            className="font-bold leading-tight mb-6 text-white"
            style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)' }}
          >
            <span className="text-yellow-400">Trusted </span>
            <span className="relative">
              Expertise
              <span
                className="absolute left-0 -bottom-2 w-full h-1 rounded-full"
                style={{ background: 'linear-gradient(90deg, #facc15, #fb923c)' }}
              />
            </span>
          </h2>

          <p className="text-xl text-white/85 leading-relaxed">
            Years of experience and a relentless commitment to quality set us apart. Here's what makes our service the trusted choice for thousands of customers.
          </p>
        </motion.div>

        {/* Expertise cards grid */}
        <motion.div
          className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
        >
          {expertiseItems.map((item, i) => (
            <motion.div
              key={i}
              className="group relative rounded-2xl p-7 overflow-hidden cursor-pointer"
              style={{
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.12)',
                backdropFilter: 'blur(12px)',
              }}
              variants={cardVariants}
              whileHover={{
                backgroundColor: 'rgba(255,255,255,0.12)',
                borderColor: 'rgba(165,180,252,0.3)',
                y: -4,
              }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{
                  background: 'linear-gradient(135deg, #5161ce 0%, #7c85e6 100%)',
                  boxShadow: '0 6px 18px rgba(81,97,206,0.4)',
                }}
              >
                <item.Icon size={22} color="#fff" />
              </div>

              <h3 className="text-white font-bold text-lg mb-3 leading-snug group-hover:text-indigo-200 transition-colors duration-200">
                {item.title}
              </h3>

              <p className="text-white/70 text-sm leading-relaxed mb-5">
                {item.description}
              </p>

              {/* Stat badge */}
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold"
                style={{
                  background: 'rgba(81,97,206,0.25)',
                  border: '1px solid rgba(165,180,252,0.25)',
                  color: '#a5b4fc',
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: '#a5b4fc' }}
                />
                {item.stat}
              </div>

              {/* Hover sweep */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent rounded-2xl"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.55 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
