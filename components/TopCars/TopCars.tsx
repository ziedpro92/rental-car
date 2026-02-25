'use client';

import CarCard from './CarCard';
import { carData } from '../../constants/Topcars';
import styles from '../Banner/Banner.module.css';
import BackgroundDecoration from '../Global/BackgroundDecoration';
import { motion } from 'framer-motion';

export default function TopCars() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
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
        <span className={styles.tagline}>Our Top Rated Cars</span>
        <h2 className={styles.heading}>
          Most <span className={styles.accentText}>Taken</span> Cars
        </h2>
        <p className={styles.subheadingCentered}>
          Experience unmatched comfort, power, and style in our most rented cars.
        </p>
      </motion.div>

      <motion.div
        className="relative z-10 max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        {carData.map((car, index) => (
          <motion.div key={index} variants={cardVariants}>
            <CarCard {...car} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
