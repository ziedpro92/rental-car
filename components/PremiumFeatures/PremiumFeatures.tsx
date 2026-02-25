'use client';

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import styles from '../Banner/Banner.module.css';
import {features} from "@/constants/feature"
import BackgroundDecoration from '../Global/BackgroundDecoration';

export default function PremiumFeatures() {

    const fadeUp = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0 },
    };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
        staggerChildren: 0.05,  
        delayChildren: 0.1       
        }
        }
  };

    const borderVariants = {
        hidden: { rotate: 0 },
        animate: {
        rotate: [0, 360],
        transition: {
            duration: 8,
            repeat: Infinity,
            ease: "linear"
        }
        }
    };


  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
        type: "spring",
        stiffness: 80,
        damping: 20
            }
        }
    };



  return (
    <section className="relative min-h-screen bg-white overflow-visible py-20 px-4 sm:px-10 lg:px-24">
       <BackgroundDecoration />
      {/* Heading Section */}
       <motion.div
        className="relative z-10 text-center mb-12"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
      >
        <span className={styles.tagline}>Why Choose Us</span>
        <h2 className={styles.heading}>
          Premium <span className={styles.accentText}>Features</span>
        </h2>
        <p className={styles.subheadingCentered}>
          We go beyond the ordinary car rental experience by providing these exceptional features for all our customers.
        </p>
      </motion.div>
     
      <motion.div
        className="relative z-10 max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className={`group relative bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden ${
              index === 0 ? 'md:col-span-2 lg:col-span-3' : // Full Insurance - large
              index === 1 ? 'md:col-span-2 lg:col-span-3' : // 24/7 Support - large
              index === 2 ? 'md:col-span-2 lg:col-span-2' : // Free Delivery - medium
              index === 3 ? 'md:col-span-2 lg:col-span-2' : // Multilingual - medium
              index === 4 ? 'md:col-span-2 lg:col-span-2' : // Secure Payments - medium
              'md:col-span-4 lg:col-span-6' // New Fleet - full width
            }`}
            variants={cardVariants}
           
          >
            {/* Background Gradient on Hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-blue-700/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            {/* Content */}
            <div className="relative z-10">
              {/* Icon and Title on same line */}
              <div className="flex items-center gap-4 mb-4">
                <motion.div 
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg flex-shrink-0"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <span className="material-icons-sharp text-white text-xl">
                    {feature.icon}
                  </span>
                </motion.div>

                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                  {feature.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {feature.description}
              </p>

              {/* Stat */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">
                  {feature.stat}
                </span>
                
              
              </div>
            </div>

            <motion.div
              className="absolute inset-0 rounded-2xl border-2 border-transparent"
              whileHover={{
                borderColor: "rgba(59, 130, 246, 0.3)",
                transition: { duration: 0.3 }
              }}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}