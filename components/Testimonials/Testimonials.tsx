'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Alice Johnson",
    text: "The car rental experience was absolutely fantastic! Clean vehicles, professional service, and competitive prices.",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
    rating: 5,
  },
  {
    name: "Bob Martinez",
    text: "Incredible quality and service. The booking process was seamless and the car was delivered on time.",
    avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
    rating: 4,
  },
  {
    name: "Charlie Brown",
    text: "I can't stop recommending this service! Best car rental experience I've ever had in Tunisia.",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400",
    rating: 5,
  },
  {
    name: "Diana Smith",
    text: "Highly recommended! Professional staff, well-maintained vehicles, and excellent customer support.",
    avatar: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=400",
    rating: 4,
  },
  {
    name: "Ethan Wilson",
    text: "Smooth experience from start to finish. The multilingual support made everything so much easier.",
    avatar: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400",
    rating: 5,
  },
  {
    name: "Fatima Al-Zahra",
    text: "Love the convenience and reliability! The free delivery service is a game-changer.",
    avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400",
    rating: 5,
  },
  {
    name: "George Thompson",
    text: "Outstanding service quality and attention to detail. Will definitely use again for future trips.",
    avatar: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400",
    rating: 4,
  },
  {
    name: "Hannah Davis",
    text: "The insurance coverage gave me complete peace of mind during my vacation. Excellent service!",
    avatar: "https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=400",
    rating: 5,
  },
];

const Testimonials = () => {
  
  const extendedTestimonials = [...testimonials, ...testimonials, ...testimonials];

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

  return (
    <div className="relative min-h-screen overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url('https://t3.ftcdn.net/jpg/05/52/64/84/360_F_552648480_ixeelxn2RPidJO1m0m6DI13aWvPZiliB.jpg')`,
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
      </div>

      <div className="relative z-10 container mx-auto px-6 py-16">
        {/* Header */}
        <motion.div 
          className="text-center mb-16 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <motion.div 
              className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6 text-white"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Customer Reviews
            </motion.div>
          </motion.div>
          
          <motion.h2 
            className="text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white"
            variants={itemVariants}
          >
            <span className="text-yellow-400">Our </span>
            <span className="relative">Testimonials
              <span className="absolute left-0 -bottom-2 w-full h-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"></span>
            </span>
          </motion.h2>
          
          <motion.p 
            className="text-xl text-white/90 leading-relaxed max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Hear what our satisfied customers are saying about their experiences with our premium car rental services.
          </motion.p>
        </motion.div>

        {/* Testimonials Scroll Container */}
        <div className="relative max-w-6xl mx-auto ">
          {/* Gradient Overlays for smooth fade effect */}
          <div className="absolute top-8 left-8 right-8 h-20  z-20 pointer-events-none " />
          <div className="absolute bottom-8 left-8 right-8 h-20 z-20 pointer-events-none " />
          
          {/* Scrolling Container */}
          <div className="h-[500px] overflow-hidden relative">
            {/* Column 1 - Scrolling Up */}
            <motion.div
              className="absolute left-0 w-1/3 pr-2"
              animate={{
                y: [0, -100 * testimonials.length]
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {extendedTestimonials.map((testimonial, i) => (
                <motion.div
                  key={`col1-${i}`}
                  className="mb-4 bg-white/10 backdrop-blur-sm rounded-xl p-4"
                  whileHover={{ 
                    backgroundColor: "rgba(255,255,255,0.15)",
                    scale: 1.02
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1">
                      <p className="text-white/90 text-sm italic mb-2">"{testimonial.text}"</p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-white/70 font-medium">— {testimonial.name}</p>
                        <div className="flex">
                          {[...Array(testimonial.rating)].map((_, starIndex) => (
                            <span key={starIndex} className="material-icons-sharp text-yellow-400 text-sm">star</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Column 2 - Scrolling Down */}
            <motion.div
              className="absolute left-1/3 w-1/3 px-1"
              animate={{
                y: [-100 * testimonials.length, 0]
              }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {extendedTestimonials.map((testimonial, i) => (
                <motion.div
                  key={`col2-${i}`}
                  className="mb-4 bg-white/10 backdrop-blur-sm rounded-xl p-4"
                  whileHover={{ 
                    backgroundColor: "rgba(255,255,255,0.15)",
                    scale: 1.02
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1">
                      <p className="text-white/90 text-sm italic mb-2">"{testimonial.text}"</p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-white/70 font-medium">— {testimonial.name}</p>
                        <div className="flex">
                          {[...Array(testimonial.rating)].map((_, starIndex) => (
                            <span key={starIndex} className="material-icons-sharp text-yellow-400 text-sm">star</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Column 3 - Scrolling Up (Different Speed) */}
            <motion.div
              className="absolute right-0 w-1/3 pl-2"
              animate={{
                y: [0, -100 * testimonials.length]
              }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              {extendedTestimonials.map((testimonial, i) => (
                <motion.div
                  key={`col3-${i}`}
                  className="mb-4 bg-white/10 backdrop-blur-sm rounded-xl p-4"
                  whileHover={{ 
                    backgroundColor: "rgba(255,255,255,0.15)",
                    scale: 1.02
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1">
                      <p className="text-white/90 text-sm italic mb-2">"{testimonial.text}"</p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-white/70 font-medium">— {testimonial.name}</p>
                        <div className="flex">
                          {[...Array(testimonial.rating)].map((_, starIndex) => (
                            <span key={starIndex} className="material-icons-sharp text-yellow-400 text-sm">star</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;