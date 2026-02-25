'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import {steps} from "@/constants/steps" 

export default function HowItWorks() {
  const [activeUsers, setActiveUsers] = useState(0);
  const [goodReviews, setGoodReviews] = useState(0);
  const [carsAvailable, setCarsAvailable] = useState(0);

  const statsRef = useRef(null);
  const stepsRef = useRef(null);

  const isStatsInView = useInView(statsRef, { once: true });


  const statsInView = useInView(statsRef, { once: false, amount: 0.4 });
  const stepsInView = useInView(stepsRef, { once: false, amount: 0.3 });

  const statsControls = useAnimation();
  const stepsControls = useAnimation();

  const animateNumber = (setter :any, target : any, duration = 2000) => {
    const start = 0;
    const increment = target / (duration / 20);
    let current = start;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setter(target);
        clearInterval(timer);
      } else {
        setter(Math.floor(current));
      }
    }, 12);
  };

  useEffect(() => {
    if (statsInView) {
      statsControls.start('visible');

      setActiveUsers(0);
      setGoodReviews(0);
      setCarsAvailable(0);

      setTimeout(() => animateNumber(setActiveUsers, 180, 2000), 200);
      setTimeout(() => animateNumber(setGoodReviews, 12, 2000), 400);
      setTimeout(() => animateNumber(setCarsAvailable, 48, 2000), 600);
    }
  }, [statsInView]);

  useEffect(() => {
  if (stepsInView) {
    stepsControls.start('visible');
    }
  }, [stepsInView]);



  const stats = [
    { value: `${activeUsers}K+`, label: "ACTIVE USERS" },
    { value: `${goodReviews}K+`, label: "GOOD REVIEWS" },
    { value: `${carsAvailable}K+`, label: "CARS AVAILABLE" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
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

  const stepVariants = {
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

  const statVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 20
      }
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,_#5161ce_0%,_#7c85e6_100%)] text-white relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute -top-20 -left-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        />
        <motion.div 
          className="absolute top-1/2 -right-32 w-80 h-80 bg-white/5 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        />
        <motion.div 
          className="absolute bottom-0 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        />
      </div>

      <div className="relative z-1 container mx-auto px-6 py-12">
        {/* Centered Header Content */}
        <motion.div 
          className="text-center mb-16 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <motion.div 
              className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.3 }}
            >
              Simple Rental Process
            </motion.div>
          </motion.div>
          
          <motion.h1 
            className="text-5xl lg:text-6xl font-bold leading-tight mb-6"
            variants={itemVariants}
            initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          >
            <span className='text-yellow-400' >How Car Rental </span><span className="relative">Works
              <span className="absolute left-0 -bottom-2 w-full h-1 bg-yellow-400 rounded-full"></span>
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-xl text-white/90 leading-relaxed max-w-2xl mx-auto"
            variants={itemVariants}
            initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          >
            Get the car you want when you need it. Our streamlined rental process makes it easy to hit the road in just a few steps.
          </motion.p>

         
          <motion.div
              ref={statsRef}
              className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate={statsControls}
            >
              {stats.map((stat, index) => (
                <motion.div key={index} variants={statVariants}>
                  <motion.div
                    className="text-3xl lg:text-4xl font-bold mb-2"
                    variants={statVariants}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-sm text-white/80 font-medium tracking-wide">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

        </motion.div>

        <motion.div 
          ref={stepsRef}
          className="max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={stepsControls}
        >
          <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="group bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 cursor-pointer overflow-hidden relative"
                variants={stepVariants}
                whileHover={{ 
                  scale: 1.02,
                  backgroundColor: "rgba(255,255,255,0.15)"
                }}
                transition={{ type: "spring", stiffness: 300 }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.3 }}
              >
                <div className="flex items-center justify-center">
                  <div className="flex items-center space-x-4 relative z-10 max-w-sm">
                  <motion.div 
                    className={`w-14 h-14 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg relative overflow-hidden`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.3 }}
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ 
                        type: "spring", 
                        stiffness: 200, 
                        delay: 0.5 + index * 0.1 
                      }}
                      
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.3 }}
                    >
                      {step.number}
                    </motion.div>
                    <motion.div
                      className="absolute inset-0 bg-white/20"
                      initial={{ scale: 0, opacity: 0 }}
                      whileHover={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      
                      whileInView="visible"
                      viewport={{ once: false, amount: 0.3 }}
                    />
                  </motion.div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <motion.div 
                        className="text-white/90"
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.3 }}
                      >
                        {step.icon}
                      </motion.div>
                      <h3 className="text-lg font-semibold">{step.title}</h3>
                    </div>
                    <p className="text-white/80 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
                </div>

                {/* Animated background effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                 
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.3 }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
