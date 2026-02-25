'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHouse,
  faCar,
  faHandshake,
  faInfoCircle,
  faEnvelope,
} from '@fortawesome/free-solid-svg-icons';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { href: '/', name: 'Home', icon: faHouse },
  { href: '/cars', name: 'Cars', icon: faCar },
  { href: '/partners', name: 'Partners', icon: faHandshake },
  { href: '/about', name: 'About', icon: faInfoCircle },
  { href: '/contact', name: 'Contact', icon: faEnvelope },
];

const Navbar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) setIsOpen(true);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      {/* Burger */}
      {isMobile && (
        <div className={styles.burger} onClick={() => setIsOpen(!isOpen)}>
          <div className={styles.burgerLine}></div>
          <div className={styles.burgerLine}></div>
          <div className={styles.burgerLine}></div>
        </div>
      )}

      <AnimatePresence>
        {(isOpen || !isMobile) && (
          <motion.div
            className={styles.navbar}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {navItems.map(({ href, name, icon }) => {
              const isActive = pathname === href;
              return (
                <Link
                  href={href}
                  key={name}
                  className={`${styles.navItem} ${isActive ? styles.active : ''}`}
                  onClick={() => isMobile && setIsOpen(false)}
                >
                  <FontAwesomeIcon icon={icon} className={styles.icon} />
                  <span>{name}</span>
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
