'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

import SettingIcon  from './icons/SettingIcon';
import ScheduleIcon from './icons/Scheduleicon';
import PaymentIcon  from './icons/Paymenticon';
import CarKeyIcon   from './icons/Carkeyicon';

/* ─── Gold color that matches the title ─── */
const GOLD = '#E8C46A';

/* ─── Step data ─── */
const STEPS = [
  {
    number: 1,
    Icon: SettingIcon,
    title: 'Choose Your Car',
    description: 'Browse our wide selection of premium vehicles and find the perfect car that suits your needs and budget.',
  },
  {
    number: 2,
    Icon: ScheduleIcon,
    title: 'Pick Location & Date',
    description: 'Select your pick-up location, drop-off point, and set your rental dates with our easy booking calendar.',
  },
  {
    number: 3,
    Icon: PaymentIcon,
    title: 'Book & Pay Securely',
    description: 'Complete your reservation with our secure payment system. Multiple payment methods accepted.',
  },
  {
    number: 4,
    Icon: CarKeyIcon,
    title: 'Enjoy Your Ride',
    description: 'Pick up your car and hit the road! Enjoy a seamless driving experience with 24/7 roadside support.',
  },
];

/* ─── Arrows — solid gold, continuous lines ─── */

function ArrowRight() {
  return (
    <svg width="100%" height="48" viewBox="0 0 90 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 24 H74" stroke={GOLD} strokeWidth="2.2" strokeLinecap="round"/>
      <path d="M64 14 L78 24 L64 34" stroke={GOLD} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M4 24 H74" stroke={GOLD} strokeWidth="5" strokeLinecap="round" opacity="0.15"/>
    </svg>
  );
}

function ArrowLeft() {
  return (
    <svg width="100%" height="48" viewBox="0 0 90 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M86 24 H16" stroke={GOLD} strokeWidth="2.2" strokeLinecap="round"/>
      <path d="M26 14 L12 24 L26 34" stroke={GOLD} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M86 24 H16" stroke={GOLD} strokeWidth="5" strokeLinecap="round" opacity="0.15"/>
    </svg>
  );
}

/** Shorter down arrow used between row-1 and row-2 on desktop */
function ArrowDown({ short = false }: { short?: boolean }) {
  /* short: viewBox height 52, normal: 90 */
  const h = short ? 52 : 90;
  const lineEnd = short ? 38 : 72;
  const arrowY1 = short ? 28 : 62;
  const arrowY2 = short ? 44 : 78;

  return (
    <svg width="48" height="100%" viewBox={`0 0 48 ${h}`} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d={`M24 4 V${lineEnd}`} stroke={GOLD} strokeWidth="2.2" strokeLinecap="round"/>
      <path d={`M14 ${arrowY1} L24 ${arrowY2} L34 ${arrowY1}`} stroke={GOLD} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d={`M24 4 V${lineEnd}`} stroke={GOLD} strokeWidth="5" strokeLinecap="round" opacity="0.15"/>
    </svg>
  );
}

/* ─── Step Card ─── */
function StepCard({ step, index }: { step: typeof STEPS[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.2 });
  const { Icon } = step;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.55, ease: 'easeOut', delay: index * 0.10 }}
      whileHover={{ scale: 1.025, translateY: -4 }}
      style={{
        position: 'relative',
        overflow: 'visible',
        background: 'rgba(255,255,255,0.10)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.20)',
        borderRadius: '18px',
        padding: '1.6rem 1.8rem',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: '1.4rem',
        cursor: 'default',
        boxShadow: '0 8px 32px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.18)',
      }}
    >
      {/* Ghost number — straddles the top border */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '1rem',
          top: '-2%',
          transform: 'translateY(-50%)',
          fontSize: '3rem',
          fontWeight: 900,
          lineHeight: 1,
          color: 'rgba(255,255,255,0.3)',
          fontFamily: 'Georgia, serif',
          letterSpacing: '-0.04em',
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        {String(step.number).padStart(2, '0')}
      </div>

      {/* Icon — rendered directly, no wrapper box */}
      <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon color={GOLD} size={52} />
      </div>

      {/* Text */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <h3
          style={{
            fontSize: '1.05rem',
            fontWeight: 700,
            color: '#fff',
            lineHeight: 1.3,
            marginBottom: '0.45rem',
            letterSpacing: '0.01em',
          }}
        >
          {step.title}
        </h3>
        <p
          style={{
            fontSize: '0.82rem',
            color: 'rgba(255,255,255,0.68)',
            lineHeight: 1.65,
            margin: 0,
          }}
        >
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

/* ─── Main Section ─── */
export default function HowItWorks() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: false, amount: 0.3 });

  return (
    <div
      className="w-full min-h-screen text-white relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #4e5ec0 0%, #6b76d8 50%, #7c85e6 100%)',
        maxWidth: '100vw',
      }}
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-20 -left-20 w-96 h-96 rounded-full blur-3xl"
          style={{ background: 'rgba(255,255,255,0.07)' }}
          animate={{ scale: [1, 1.12, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-0 -right-32 w-96 h-96 rounded-full blur-3xl"
          style={{ background: 'rgba(212,168,75,0.08)' }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20">

        {/* Header */}
        <motion.div
          ref={headerRef}
          className="text-center mb-14 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-5"
            style={{
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.22)',
              letterSpacing: '0.04em',
            }}
          >
            Simple Rental Process
          </motion.div>

          <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-5">
            <span style={{ color: GOLD }}>How Car Rental </span>
            <span className="relative">
              Works
              <span
                className="absolute left-0 -bottom-2 w-full h-1 rounded-full"
                style={{ background: GOLD }}
              />
            </span>
          </h1>

          <p className="text-lg leading-relaxed max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.75)' }}>
            Find the best deals on your dream car.
            Here is how it all works: the process.
          </p>
        </motion.div>

        {/* ── Desktop 2×2 grid ── */}
        <div className="hidden md:block max-w-4xl mx-auto">

          {/* Row 1: Step 1 → Step 2 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px 1fr', alignItems: 'center' }}>
            <StepCard step={STEPS[0]} index={0} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ArrowRight />
            </div>
            <StepCard step={STEPS[1]} index={1} />
          </div>

          {/* Short down arrow on right column only (Step 2 → Step 3) */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px 1fr', height: '48px' }}>
            <div />
            <div />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ArrowDown short={true} />
            </div>
          </div>

          {/* Row 2: Step 4 ← Step 3 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px 1fr', alignItems: 'center' }}>
            <StepCard step={STEPS[3]} index={3} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ArrowLeft />
            </div>
            <StepCard step={STEPS[2]} index={2} />
          </div>
        </div>

        {/* ── Mobile: single column ── */}
        <div className="md:hidden flex flex-col gap-4 max-w-sm mx-auto">
          {STEPS.map((step, i) => (
            <div key={step.number}>
              <StepCard step={step} index={i} />
              {i < STEPS.length - 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', height: '48px' }}>
                  <ArrowDown />
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}