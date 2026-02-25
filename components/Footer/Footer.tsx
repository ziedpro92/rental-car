'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Car, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerSections = [
    {
      title: "Services",
      links: [
        "Car Rental",
        "Long-term Lease",
        "Corporate Fleet",
        "Airport Transfer",
        "Wedding Cars",
        "Luxury Vehicles"
      ]
    },
    {
      title: "Support",
      links: [
        "24/7 Customer Service",
        "Roadside Assistance",
        "Insurance Claims",
        "Booking Help",
        "FAQ",
        "Contact Us"
      ]
    },
    {
      title: "Company",
      links: [
        "About Us",
        "Our Fleet",
        "Locations",
        "Careers",
        "Press",
        "Partners"
      ]
    },
    {
      title: "Legal",
      links: [
        "Terms of Service",
        "Privacy Policy",
        "Cookie Policy",
        "Rental Agreement",
        "Cancellation Policy",
        "Damage Policy"
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <footer className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute -top-20 -left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div 
          className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -40, 0],
            y: [0, 40, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="bg-white/5 backdrop-blur-md border-t border-white/10">
          <div className="container mx-auto px-6 py-16">
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-6 gap-12"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
            >
              {/* Company Info */}
              <motion.div 
                className="lg:col-span-2"
                variants={itemVariants}
              >
                <motion.div 
                  className="flex items-center gap-3 mb-6"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg">
                    <Car className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">CarRental</h3>
                </motion.div>
                
                <p className="text-white/80 leading-relaxed mb-6">
                  Your trusted partner for premium car rental services in Tunisia. We provide reliable, 
                  comfortable, and affordable transportation solutions for all your travel needs.
                </p>

                {/* Contact Info */}
                <div className="space-y-3">
                  <motion.div 
                    className="flex items-center gap-3 text-white/80"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Phone className="w-4 h-4 text-blue-400" />
                    <span>+216 70 123 456</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-3 text-white/80"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Mail className="w-4 h-4 text-blue-400" />
                    <span>contact@carrental.tn</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center gap-3 text-white/80"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <MapPin className="w-4 h-4 text-blue-400" />
                    <span>123 Avenue Habib Bourguiba, Tunis</span>
                  </motion.div>
                </div>
              </motion.div>

              {/* Footer Links */}
              {footerSections.map((section, index) => (
                <motion.div 
                  key={section.title}
                  variants={itemVariants}
                >
                  <h4 className="text-lg font-semibold text-white mb-6">{section.title}</h4>
                  <ul className="space-y-3">
                    {section.links.map((link, linkIndex) => (
                      <motion.li 
                        key={linkIndex}
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <a 
                          href="#" 
                          className="text-white/70 hover:text-white transition-colors duration-300"
                        >
                          {link}
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="bg-white/10 backdrop-blur-md border-t border-white/10">
          <div className="container mx-auto px-6 py-8">
            <motion.div 
              className="flex flex-col md:flex-row items-center justify-between gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
            >
              {/* Copyright */}
              <motion.p 
                className="text-white/70 text-center md:text-left"
                variants={itemVariants}
              >
                © 2024 CarRental Tunisia. All rights reserved. | Designed with ❤️ for exceptional experiences.
              </motion.p>

              {/* Social Links */}
              <motion.div 
                className="flex items-center gap-4"
                variants={itemVariants}
              >
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all duration-300"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </motion.div>

              {/* Scroll to Top Button */}
              <motion.button
                onClick={scrollToTop}
                className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                variants={itemVariants}
              >
                <ArrowUp className="w-5 h-5" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;