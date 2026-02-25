'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from '../Banner/Banner.module.css';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import BackgroundDecoration from '../Global/BackgroundDecoration';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      details: "+216 70 123 456",
      subDetails: "Available 24/7"
    },
    {
      icon: Mail,
      title: "Email Us",
      details: "contact@carental.tn",
      subDetails: "Quick response guaranteed"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "123 Avenue Habib Bourguiba",
      subDetails: "Tunis, Tunisia"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: "Mon - Sun: 24/7",
      subDetails: "Always here for you"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  
    const fadeUp = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0 },
    };

  const cardVariants = {
   hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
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
        <span className={styles.tagline}>Get In Touch</span>
        <h2 className={styles.heading}>
        Contact <span className={styles.accentText}>Us</span>
        </h2>
        <p className={styles.subheadingCentered}>
        Ready to start your journey? We're here to help you find the perfect vehicle for your needs.
        </p>
    </motion.div>

    {/* Contact Content */}
    <div className="relative z-10 max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
        >
            {contactInfo.map((info, index) => (
            <motion.div
                key={index}
                className="group bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden relative"
                variants={cardVariants}
                
            >
                
                <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(135deg, #5161ce0d 0%, #7c85e60d 100%)' }}
                />

                {/* Content */}
                <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                    <motion.div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #5161ce 0%, #7c85e6 100%)' }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    >
                    <info.icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-[#5161ce] transition-colors duration-300">
                    {info.title}
                    </h3>
                </div>

                {/* Details */}
                <div className="ml-16">
                    <p className="text-gray-900 font-medium mb-1">{info.details}</p>
                    <p className="text-gray-600 text-sm">{info.subDetails}</p>
                </div>
                </div>

                {/* Hover Border Effect */}
                <motion.div
                className="absolute inset-0 rounded-2xl border-2 border-transparent"
                whileHover={{
                    borderColor: "rgba(81, 97, 206, 0.3)",
                    transition: { duration: 0.3 }
                }}
                />
            </motion.div>
            ))}
        </motion.div>

        {/* Contact Form */}
        <motion.div
            className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
        >
            <form onSubmit={handleSubmit} className="space-y-6 flex flex-col h-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div whileFocus={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
                <label className="block text-gray-700 text-sm font-medium mb-2">Full Name</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5161ce] focus:border-transparent transition-all duration-300"
                    placeholder="Enter your name"
                    required
                />
                </motion.div>

                <motion.div whileFocus={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
                <label className="block text-gray-700 text-sm font-medium mb-2">Email Address</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5161ce] focus:border-transparent transition-all duration-300"
                    placeholder="Enter your email"
                    required
                />
                </motion.div>
            </div>

            <motion.div whileFocus={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
                <label className="block text-gray-700 text-sm font-medium mb-2">Phone Number</label>
                <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5161ce] focus:border-transparent transition-all duration-300"
                placeholder="Enter your phone number"
                />
            </motion.div>

            <motion.div whileFocus={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
                <label className="block text-gray-700 text-sm font-medium mb-2">Message</label>
                <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={5}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5161ce] focus:border-transparent transition-all duration-300 resize-none"
                placeholder="Tell us about your rental needs..."
                required
                />
            </motion.div>
            <div className="mt-auto pt-4">
            <motion.button
                type="submit"
                className="w-full cursor-pointer relative overflow-hidden text-white font-semibold py-4 px-8 rounded-xl shadow-lg transition-all duration-300"
                style={{ background: 'linear-gradient(135deg, #5161ce 0%, #7c85e6 100%)' }}
                whileHover={{ scale: 1.015, filter: 'brightness(1.1)' }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitted}
            >
                <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.5 }}
                />
                <span className="relative flex items-center justify-center gap-2">
                {isSubmitted ? (
                    <>
                    <CheckCircle className="w-5 h-5" />
                    Message Sent!
                    </>
                ) : (
                    <>
                    <Send className="w-5 h-5" />
                    Send Message
                    </>
                )}
                </span>
            </motion.button>
            </div>
            </form>
        </motion.div>
        </div>
    </div>
    </section>

  );
};

export default ContactUs;