'use client';

import React, { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import {partners} from "@/constants/Partners"

export default function TrustedPartners() {
  const sectionRef = useRef(null);
  const partnersRef = useRef(null);
  const backgroundRef = useRef(null);

  const sectionInView = useInView(sectionRef, { once: false, amount: 0.3 });
  const partnersInView = useInView(partnersRef, { once: false, amount: 0.2 });

  const sectionControls = useAnimation();
  const partnersControls = useAnimation();

  useEffect(() => {
    if (sectionInView) {
      sectionControls.start('visible');
    }
  }, [sectionInView]);

  useEffect(() => {
    if (partnersInView) {
      partnersControls.start('visible');
    }
  }, [partnersInView]);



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

  const cardVariants = {
    hidden: { opacity: 0, y: 40, rotateY: -15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateY: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 20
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


  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        ref={backgroundRef}
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=1920')`
        }}
        initial={{ scale: 1.1 }}
        animate={{
          scale: [1.1, 1.05, 1.1],
          transition: {
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
      />
      
      {/* Overlay */}
    <div className="absolute inset-0 bg-[linear-gradient(135deg,_#5161ce_0%,_#7c85e6_100%)] opacity-90" />
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Elements */}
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
          className="absolute top-1/2 -right-32 w-80 h-80 bg-purple-500/10 rounded-full blur-2xl"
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
        
        <motion.div 
          className="absolute bottom-10 left-1/3 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3],
            x: [0, 30, 0],
            y: [0, -20, 0]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-16">
        {/* Header */}
        <motion.div 
          ref={sectionRef}
          className="text-center mb-16 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={sectionControls}
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <motion.div 
              className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6 text-white"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Our Network
            </motion.div>
          </motion.div>
          
          <motion.h2 
            className="text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white"
            variants={itemVariants}
          >
            <span className='text-yellow-400' >Trusted</span> <span className="relative">Partners
              <span className="absolute left-0 -bottom-2 w-full h-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"></span>
            </span>
          </motion.h2>
          
          <motion.p 
            className="text-xl text-white/90 leading-relaxed max-w-2xl mx-auto"
            variants={itemVariants}
          >
            We collaborate with industry leaders to provide you with the most reliable, innovative, and comprehensive car rental experience.
          </motion.p>
        </motion.div>

        {/* Partners Grid */}
        <motion.div 
          ref={partnersRef}
          className="max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={partnersControls}
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
        >
          <div className="space-y-8">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.id}
                className="group relative w-full bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 cursor-pointer overflow-hidden"
                variants={cardVariants}
                whileHover={{ 
                  backgroundColor: "rgba(255,255,255,0.15)"
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Moving Element Border Animation */}
                <div 
                    className="absolute w-32 h-32 rounded-full opacity-40 blur-xl"
                    style={{
                        background: 'radial-gradient(#cbacf9 30%, transparent 70%)',
                        animation: 'moveAroundCard 6s linear infinite',
                        transform: 'translate(-64px, -64px)'
                }}
                />

                {/* Content */}
               <div className={`relative z-10 flex flex-col-reverse sm:flex-row ${index % 2 === 1 ? 'sm:flex-row-reverse' : ''} items-start sm:items-center gap-6`}>
                  {/* Text Content */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-white mb-4 relative">
                      <span className="relative">
                        {partner.name}
                        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-400 rounded-full group-hover:w-full transition-all duration-300"></span>
                      </span>
                    </h3>

                    <p className="text-white/80 text-base leading-relaxed mb-6">
                      {partner.description}
                    </p>

                    {/* Learn More Button with Conic Gradient Border */}
                    <motion.button
                      className="relative w-40 h-12 rounded-xl overflow-hidden p-[2px]"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Animated Border */}
                      <motion.div
                        className="absolute inset-0 rounded-xl"
                        style={{
                          background: `conic-gradient(from 0deg, transparent, rgba(255,255,255,0.3), transparent)`,
                        }}
                        initial={{ rotate: 0, opacity: 0 }}
                        whileHover={{ 
                          opacity: 1,
                          rotate: 360,
                          transition: {
                            opacity: { duration: 0.2 },
                            rotate: {
                              duration: 1,
                              repeat: Infinity,
                              ease: "linear"
                            }
                          }
                        }}
                      />

                      {/* Animated Border Shadow */}
                      <motion.div
                          className="absolute cursor-pointer inset-0 rounded-xl blur-sm group-hover:z-20 transition-[z-index] duration-200"
                          style={{
                            background: `conic-gradient(from 0deg, transparent, rgba(255,255,255,0.5), transparent)`,
                            opacity: 0.6
                          }}
                          variants={borderVariants}
                          initial="hidden"
                          animate="animate"
                        />


                      
                      {/* Button Element */}
                      <div 
                        className="relative w-full h-full cursor-pointer rounded-xl backdrop-blur-md border border-white/20 flex items-center justify-center text-white font-medium text-sm transition-all duration-300 overflow-hidden"
                        style={{
                          background: 'linear-gradient(135deg, #5161ce 0%, #7c85e6 100%)'
                        }}
                      >
                        <span className="relative z-10">Learn More</span>
                        <motion.div
                          className="absolute inset-0 bg-white/10"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: "100%" }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </motion.button>
                  </div>

                  {/* Company Image */}
                <motion.div 
                  className="w-full sm:w-48 h-40 rounded-xl overflow-hidden shadow-lg flex-shrink-0"
                >
                  <img 
                    src={partner.image} 
                    alt={partner.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                </div>

                {/* Hover Background Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes moveAroundCard {
          0% {
            left: 32px;
            top: 0px;
          }
          24% {
            left: calc(100% - 32px);
            top: 0px;
          }
          26% {
            left: 100%;
            top: 32px;
          }
          49% {
            left: 100%;
            top: calc(100% - 32px);
          }
          51% {
            left: calc(100% - 32px);
            top: 100%;
          }
          74% {
            left: 32px;
            top: 100%;
          }
          76% {
            left: 0px;
            top: calc(100% - 32px);
          }
          99% {
            left: 0px;
            top: 32px;
          }
          100% {
            left: 32px;
            top: 0px;
          }
        }
      `}</style>
    </div>
  );
}