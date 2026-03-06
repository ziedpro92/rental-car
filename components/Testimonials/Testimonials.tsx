'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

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

/* Double the list so we can animate by -50% for a seamless loop */
const doubled = [...testimonials, ...testimonials];

function TestimonialCard({ t }: { t: typeof testimonials[0] }) {
  return (
    <div className="mb-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/15 transition-colors duration-200">
      <div className="flex items-start gap-3">
        <img
          src={t.avatar}
          alt={t.name}
          className="w-12 h-12 rounded-full object-cover flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <p className="text-white/90 text-sm italic mb-2">"{t.text}"</p>
          <div className="flex items-center justify-between">
            <p className="text-xs text-white/70 font-medium">— {t.name}</p>
            <div className="flex">
              {[...Array(t.rating)].map((_, i) => (
                <span key={i} className="material-icons-sharp text-yellow-400 text-sm">star</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const Testimonials = () => {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: false, amount: 0.3 });

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* CSS keyframe animations injected inline */}
      <style>{`
        @keyframes scrollUp {
          from { transform: translateY(0); }
          to   { transform: translateY(-50%); }
        }
        @keyframes scrollDown {
          from { transform: translateY(-50%); }
          to   { transform: translateY(0); }
        }
        @keyframes scrollLeft {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .col-up        { animation: scrollUp   28s linear infinite; }
        .col-down      { animation: scrollDown 32s linear infinite; }
        .col-up-slow   { animation: scrollUp   38s linear infinite; }
        .row-left      { display: flex; width: max-content; animation: scrollLeft 30s linear infinite; }
      `}</style>

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url('https://t3.ftcdn.net/jpg/05/52/64/84/360_F_552648480_ixeelxn2RPidJO1m0m6DI13aWvPZiliB.jpg')` }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,_#5161ce_0%,_#7c85e6_100%)] opacity-90" />

      {/* Ambient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-20 -left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/2 -right-32 w-80 h-80 bg-purple-500/10 rounded-full blur-2xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-16">
        {/* Header */}
        <motion.div
          ref={headerRef}
          className="text-center mb-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6 text-white">
            Customer Reviews
          </div>

          <h2 className="text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white">
            <span className="text-yellow-400">Our </span>
            <span className="relative">
              Testimonials
              <span className="absolute left-0 -bottom-2 w-full h-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full" />
            </span>
          </h2>

          <p className="text-xl text-white/90 leading-relaxed max-w-2xl mx-auto">
            Hear what our satisfied customers are saying about their experiences with our premium car rental services.
          </p>
        </motion.div>

        {/* ── Desktop: 3 scrolling columns ── */}
        <div className="hidden md:block relative max-w-6xl mx-auto">
          {/* Top & bottom fade masks */}
          <div className="absolute top-0 left-0 right-0 h-16 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to bottom, rgba(81,97,206,0.9), transparent)' }} />
          <div className="absolute bottom-0 left-0 right-0 h-16 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to top, rgba(81,97,206,0.9), transparent)' }} />

          <div className="h-[520px] overflow-hidden flex gap-4">
            {/* Column 1 — up */}
            <div className="flex-1 overflow-hidden">
              <div className="col-up">
                {doubled.map((t, i) => <TestimonialCard key={`c1-${i}`} t={t} />)}
              </div>
            </div>

            {/* Column 2 — down */}
            <div className="flex-1 overflow-hidden">
              <div className="col-down">
                {doubled.map((t, i) => <TestimonialCard key={`c2-${i}`} t={t} />)}
              </div>
            </div>

            {/* Column 3 — up slow */}
            <div className="flex-1 overflow-hidden">
              <div className="col-up-slow">
                {doubled.map((t, i) => <TestimonialCard key={`c3-${i}`} t={t} />)}
              </div>
            </div>
          </div>
        </div>

        {/* ── Mobile: horizontal scrolling ticker ── */}
        <div className="md:hidden relative overflow-hidden">
          {/* Left & right fade masks */}
          <div className="absolute top-0 left-0 bottom-0 w-10 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to right, rgba(81,97,206,0.9), transparent)' }} />
          <div className="absolute top-0 right-0 bottom-0 w-10 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(to left, rgba(81,97,206,0.9), transparent)' }} />

          <div className="row-left">
            {doubled.map((t, i) => (
              <div key={`mob-${i}`} style={{ width: '280px', flexShrink: 0, paddingRight: '12px' }}>
                <TestimonialCard t={t} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
