'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faCar, faHandshake, faInfoCircle, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, UserCircle } from 'lucide-react';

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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 900;
      setIsMobile(mobile);
      if (!mobile) setIsOpen(false);
    };
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <motion.nav
        className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <Car size={24} className={styles.logoIcon} />
          <span className={styles.logoText}>
            Drive<span className={styles.logoAccent}>Rent</span>
          </span>
        </Link>

        {/* Desktop nav – original pill-expand style */}
        {!isMobile && (
          <div className={styles.navLinks}>
            {navItems.map(({ href, name, icon }) => {
              const isActive = pathname === href;
              return (
                <Link
                  href={href}
                  key={name}
                  className={`${styles.navItem} ${isActive ? styles.active : ''}`}
                >
                  <FontAwesomeIcon icon={icon} className={styles.icon} />
                  <span>{name}</span>
                </Link>
              );
            })}
          </div>
        )}

        {!isMobile && (
          <Link href="/signup" className={styles.ctaButton}>
            <UserCircle size={16} />
            Sign Up
          </Link>
        )}

        {isMobile && (
          <button
            className={styles.burger}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <span className={styles.burgerLine} />
            <span className={styles.burgerLine} />
            <span className={styles.burgerLine} />
          </button>
        )}
      </motion.nav>

      <AnimatePresence>
        {isMobile && isOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {navItems.map(({ href, name, icon }) => {
              const isActive = pathname === href;
              return (
                <Link
                  href={href}
                  key={name}
                  className={`${styles.mobileNavItem} ${isActive ? styles.active : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  <FontAwesomeIcon icon={icon} className={styles.icon} />
                  <span>{name}</span>
                </Link>
              );
            })}
            <Link href="/signup" className={styles.mobileCta} onClick={() => setIsOpen(false)}>
              Sign Up
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
