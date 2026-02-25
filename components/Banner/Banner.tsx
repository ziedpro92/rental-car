'use client';

import BackgroundDecoration from "../Global/BackgroundDecoration";
import Image from 'next/image';
import styles from './Banner.module.css';
import { ChevronRight } from 'lucide-react';
import { useState } from 'react';
import SearchFilter from './SearchFilterProps';
import { motion } from 'framer-motion';

const Banner = () => {
  const [showFilter, setShowFilter] = useState(false);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  const imageAnim = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <section className={styles.bannerSection}>
      <BackgroundDecoration />

      <div className="container mx-auto flex flex-col-reverse md:flex-row md:justify-between items-center px-6 lg:px-10 h-screen relative z-10">

        {/* Text Content */}
        <motion.div
          className="w-full md:w-1/2 text-center md:text-left mt-10 md:mt-0"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className={styles.tagline}>Premium Car Rental Service</span>
          <motion.h1
            className={styles.heading}
            variants={fadeUp}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            Drive the Future with{' '}
            <span className={styles.accentText}>Confidence</span>
          </motion.h1>
          <motion.p
            className={styles.subheading}
            variants={fadeUp}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Discover premium rental cars, reliable partners, and seamless booking experiences all in one place.
          </motion.p>

          {/* Button */}
          <motion.div
            className={styles.buttonContainer}
            variants={fadeUp}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <button
              onClick={() => setShowFilter(!showFilter)}
              className={styles.scheduleButton}
            >
              <span className={styles.buttonText}>Schedule your journey</span>
              <ChevronRight size={18} />
            </button>
            {showFilter && <SearchFilter onClose={() => setShowFilter(false)} />}
          </motion.div>
        </motion.div>

        {/* Image */}
        <motion.div
          className="w-full md:w-1/2 flex justify-center relative"
          variants={imageAnim}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className={styles.imageContainer}>
            <div className={styles.splashWrapper}>
              <Image
                src="/assets/Cars/car-bg.png"
                alt="Premium rental car"
                width={900}
                height={600}
                priority
                className={styles.carImage}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Banner;
