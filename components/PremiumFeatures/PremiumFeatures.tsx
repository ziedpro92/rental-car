'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from '../Banner/Banner.module.css';
import { features } from '@/constants/feature';
import BackgroundDecoration from '../Global/BackgroundDecoration';

export default function PremiumFeatures() {
  return (
    <section className="relative min-h-screen bg-white overflow-visible py-20 px-4 sm:px-10 lg:px-24">
      <BackgroundDecoration />
      <motion.div
        className="relative z-10 text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <span className={styles.tagline}>Why Choose Us</span>
        <h2 className={styles.heading}>
          Premium <span className={styles.accentText}>Features</span>
        </h2>
        <p className={styles.subheadingCentered}>
          We go beyond the ordinary car rental experience by providing these exceptional features for all our customers.
        </p>
      </motion.div>
      <div className="relative z-10 max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className={`group relative bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden ${
              index === 0 ? 'md:col-span-2 lg:col-span-3' :
              index === 1 ? 'md:col-span-2 lg:col-span-3' :
              index === 2 ? 'md:col-span-2 lg:col-span-2' :
              index === 3 ? 'md:col-span-2 lg:col-span-2' :
              index === 4 ? 'md:col-span-2 lg:col-span-2' :
              'md:col-span-4 lg:col-span-6'
            }`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.45 }}
          >
            <motion.div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-blue-700/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-4">
                <motion.div
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5161ce] to-[#7c85e6] flex items-center justify-center shadow-lg flex-shrink-0"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <span className="material-icons-sharp text-white text-xl">{feature.icon}</span>
                </motion.div>
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-[#5161ce] transition-colors duration-300">
                  {feature.title}
                </h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{feature.description}</p>
              <span className="text-sm font-medium bg-gradient-to-r from-[#5161ce] to-[#7c85e6] bg-clip-text text-transparent">
                {feature.stat}
              </span>
            </div>
            <motion.div
              className="absolute inset-0 rounded-2xl border-2 border-transparent"
              whileHover={{ borderColor: 'rgba(81,97,206,0.3)', transition: { duration: 0.3 } }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
