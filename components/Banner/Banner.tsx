'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import styles from './Banner.module.css';

/* ─────────────────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────────────────── */
const TABS = [
  { id: 'daily',   label: 'Daily Rental',     matIcon: 'directions_car' },
  { id: 'weekly',  label: 'Weekly Rental',    matIcon: 'calendar_month' },
  { id: 'airport', label: 'Airport Transfer', matIcon: 'flight' },
  { id: 'hourly',  label: 'Hourly',           matIcon: 'schedule' },
];

const LOCATIONS = [
  'New York – JFK Airport',
  'New York – LaGuardia',
  'Los Angeles – LAX Airport',
  'Los Angeles – Downtown',
  'Miami International Airport',
  'Miami – South Beach',
  "Chicago – O'Hare Airport",
  'Chicago – Midway',
  'San Francisco – SFO Airport',
  'Las Vegas – Harry Reid Airport',
  'Las Vegas – Strip',
  'Dallas – DFW Airport',
  'Seattle – SEA Airport',
  'Boston – Logan Airport',
  'Atlanta – Hartsfield Airport',
];

const HERO_BADGES = [
  { icon: 'verified_user', label: 'Full insurance coverage' },
  { icon: 'support_agent', label: '24/7 customer support' },
  { icon: 'local_shipping', label: 'Free delivery' },
];

/* ─────────────────────────────────────────────────────────
   CUSTOM SELECT — fully styled, no native <select>
───────────────────────────────────────────────────────── */
interface CustomSelectProps {
  value: string;
  onChange: (val: string) => void;
  options: string[];
  placeholder?: string;
}

const CustomSelect: React.FC<CustomSelectProps> = ({
  value, onChange, options, placeholder = 'Select…',
}) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const select = (opt: string) => { onChange(opt); setOpen(false); };

  return (
    <div ref={wrapRef} className={styles.customSelect}>
      {/* Trigger — whole row is clickable */}
      <div
        className={`${styles.selectTrigger} ${open ? styles.selectTriggerOpen : ''}`}
        onClick={() => setOpen(prev => !prev)}
        role="combobox"
        aria-expanded={open}
        tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && setOpen(prev => !prev)}
      >
        <span className={value ? styles.selectValue : styles.selectPlaceholder}>
          {value || placeholder}
        </span>
        <span
          className={`material-icons-sharp ${styles.selectChevron} ${open ? styles.selectChevronOpen : ''}`}
          style={{ fontSize: '18px' }}
        >
          expand_more
        </span>
      </div>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.selectDropdown}
            initial={{ opacity: 0, y: -6, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -4, scaleY: 0.97 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            style={{ originY: 0 }}
          >
            {options.map(opt => (
              <div
                key={opt}
                className={`${styles.selectOption} ${value === opt ? styles.selectOptionActive : ''}`}
                onClick={() => select(opt)}
              >
                {value === opt && (
                  <span className="material-icons-sharp" style={{ fontSize: '14px', color: '#5161ce', flexShrink: 0 }}>check</span>
                )}
                {opt}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────
   BANNER
───────────────────────────────────────────────────────── */
const Banner = () => {
  const [activeTab,     setActiveTab]     = useState('daily');
  const [pickupCity,    setPickupCity]    = useState('');
  const [dropoffCity,   setDropoffCity]   = useState('');
  const [pickupDate,    setPickupDate]    = useState<Date | null>(null);
  const [returnDate,    setReturnDate]    = useState<Date | null>(null);
  const [mobileOpen,    setMobileOpen]    = useState(false);

  // Refs for DatePicker — lets us open the calendar from icon click
  const pickupPickerRef = useRef<any>(null);
  const returnPickerRef = useRef<any>(null);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const handlePickupDateChange = (date: Date | null) => {
    setPickupDate(date);
    if (returnDate && date && returnDate <= date) setReturnDate(null);
  };

  const returnMinDate = pickupDate
    ? new Date(pickupDate.getTime() + 86_400_000)
    : new Date(today.getTime() + 86_400_000);

  const activeTabData = TABS.find(t => t.id === activeTab)!;

  const fadeUp = {
    hidden:  { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
  };

  // Mobile summary line
  const mobileSummary = [
    pickupCity   ? pickupCity.split('–')[0].trim()   : 'Pick-up city',
    dropoffCity  ? dropoffCity.split('–')[0].trim()  : 'Drop-off city',
    pickupDate   ? pickupDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : null,
    returnDate   ? returnDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : null,
  ].filter(Boolean).join(' · ');

  return (
    <section className={styles.bannerSection}>
      {/* Background */}
      <div className={styles.bannerBg}>
        <div className={styles.bgImage} />
        <div className={styles.bgOverlay} />
        <div className={styles.bgOverlayInner} />
      </div>

      {/* Hero text */}
      <div className={styles.heroContent}>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.13 } } }}
        >
          <motion.span className={styles.heroTagline} variants={fadeUp} transition={{ duration: 0.6 }}>
            ✦ Premium Car Rental Service
          </motion.span>

          <motion.h1 className={styles.heroHeading} variants={fadeUp} transition={{ duration: 0.65, delay: 0.05 }}>
            Drive the Future<br />
            with <span className={styles.heroAccent}>Confidence</span>
          </motion.h1>

          <motion.p className={styles.heroSub} variants={fadeUp} transition={{ duration: 0.6, delay: 0.12 }}>
            Discover premium rental cars, reliable partners, and seamless booking experiences — all in one place.
          </motion.p>

          <motion.div className={styles.heroBadges} variants={fadeUp} transition={{ duration: 0.6, delay: 0.2 }}>
            {HERO_BADGES.map(({ icon, label }) => (
              <span key={label} className={styles.heroBadge}>
                <span className="material-icons-sharp" style={{ fontSize: '14px', color: '#fde68a' }}>{icon}</span>
                {label}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* ── Pick-up form ── */}
      <motion.div
        className={styles.pickupWrapper}
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.6, ease: 'easeOut' }}
      >
        <div style={{borderRadius:'3.5rem 0px'}} className={styles.pickupCard }>

          {/* ══ DESKTOP: tabs always visible ══ */}
          <div className={`${styles.typeTabs} ${styles.desktopOnly}`}>
            {TABS.map(({ id, label, matIcon }) => (
              <button
                key={id}
                className={`${styles.typeTab} ${activeTab === id ? styles.typeTabActive : ''}`}
                onClick={() => setActiveTab(id)}
              >
                <span className="material-icons-sharp" style={{ fontSize: '14px' }}>{matIcon}</span>
                {label}
              </button>
            ))}
          </div>

          {/* ══ MOBILE: accordion trigger ══ */}
          <button
            className={`${styles.mobileAccordionTrigger} ${styles.mobileOnly}`}
            onClick={() => setMobileOpen(prev => !prev)}
          >
            <div className={styles.mobileAccordionLeft}>
              <div className={styles.mobileAccordionTab}>
                <span className="material-icons-sharp" style={{ fontSize: '16px', color: '#5161ce' }}>
                  {activeTabData.matIcon}
                </span>
                <span>{activeTabData.label}</span>
              </div>
              {mobileSummary && (
                <p className={styles.mobileAccordionSummary}>{mobileSummary}</p>
              )}
            </div>
            <span
              className={`material-icons-sharp ${styles.mobileAccordionChevron} ${mobileOpen ? styles.mobileAccordionChevronOpen : ''}`}
              style={{ fontSize: '20px' }}
            >
              expand_more
            </span>
          </button>

          {/* ══ MOBILE: expandable tab switcher ══ */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                className={`${styles.mobileTabRow} ${styles.mobileOnly}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                style={{ overflow: 'hidden' }}
              >
                <div className={styles.mobileTabGrid}>
                  {TABS.map(({ id, label, matIcon }) => (
                    <button
                      key={id}
                      className={`${styles.mobileTabBtn} ${activeTab === id ? styles.mobileTabBtnActive : ''}`}
                      onClick={() => setActiveTab(id)}
                    >
                      <span className="material-icons-sharp" style={{ fontSize: '16px' }}>{matIcon}</span>
                      {label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ══ DESKTOP fields row ══ */}
          <div className={`${styles.fieldsRow} ${styles.desktopOnly}`}>

            {/* Pick-Up Location */}
            <div className={styles.field}>
              <label className={styles.fieldLabel}>
                <span className="material-icons-sharp" style={{ fontSize: '15px' }}>place</span>
                Pick-Up Location
              </label>
              <CustomSelect
                value={pickupCity}
                onChange={setPickupCity}
                options={LOCATIONS}
                placeholder="Select city or airport…"
              />
            </div>

            <div className={styles.fieldDivider} />

            {/* Drop Off Location */}
            <div className={styles.field}>
              <label className={styles.fieldLabel}>
                <span className="material-icons-sharp" style={{ fontSize: '15px' }}>flag</span>
                Drop Off Location
              </label>
              <CustomSelect
                value={dropoffCity}
                onChange={setDropoffCity}
                options={LOCATIONS}
                placeholder="Select city or airport…"
              />
            </div>

            <div className={styles.fieldDivider} />

            {/* Pick-Up Date */}
            <div className={styles.field}>
              <label className={styles.fieldLabel}>
                <span className="material-icons-sharp" style={{ fontSize: '15px' }}>calendar_today</span>
                Pick-Up Date
              </label>
              <div className={styles.dateInputWrapper}>
                <DatePicker
                  ref={pickupPickerRef}
                  selected={pickupDate}
                  onChange={handlePickupDateChange}
                  minDate={today}
                  dateFormat="MMM d, yyyy"
                  placeholderText="Select date…"
                  className={styles.fieldDateInput}
                  wrapperClassName={styles.datepickerWrapper}
                  calendarClassName="bannerDatepicker"
                  showPopperArrow={false}
                  autoComplete="off"
                />
                {/* Calendar icon opens the picker */}
                <span
                  className={`material-icons-sharp ${styles.calendarIcon}`}
                  style={{ fontSize: '18px' }}
                  onClick={() => pickupPickerRef.current?.setOpen(true)}
                >
                  event
                </span>
              </div>
            </div>

            <div className={styles.fieldDivider} />

            {/* Return Date */}
            <div className={styles.field}>
              <label className={styles.fieldLabel}>
                <span className="material-icons-sharp" style={{ fontSize: '15px' }}>event_available</span>
                Return Date
              </label>
              <div className={styles.dateInputWrapper}>
                <DatePicker
                  ref={returnPickerRef}
                  selected={returnDate}
                  onChange={(date: Date | null) => setReturnDate(date)}
                  minDate={returnMinDate}
                  dateFormat="MMM d, yyyy"
                  placeholderText="Select date…"
                  className={styles.fieldDateInput}
                  wrapperClassName={styles.datepickerWrapper}
                  calendarClassName="bannerDatepicker"
                  showPopperArrow={false}
                  autoComplete="off"
                />
                <span
                  className={`material-icons-sharp ${styles.calendarIcon}`}
                  style={{ fontSize: '18px' }}
                  onClick={() => returnPickerRef.current?.setOpen(true)}
                >
                  event
                </span>
              </div>
            </div>

            <button className={styles.searchBtn}>
              <span className="material-icons-sharp" style={{ fontSize: '20px' }}>search</span>
              Search
            </button>
          </div>

          {/* ══ MOBILE fields — accordion body ══ */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                className={`${styles.mobileFieldsBody} ${styles.mobileOnly}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: 'easeInOut' }}
                style={{ overflow: 'hidden' }}
              >
                <div className={styles.mobileFields}>

                  {/* Two location selects */}
                  <div className={styles.mobileField}>
                    <label className={styles.fieldLabel}>
                      <span className="material-icons-sharp" style={{ fontSize: '15px' }}>place</span>
                      Pick-Up Location
                    </label>
                    <CustomSelect value={pickupCity} onChange={setPickupCity} options={LOCATIONS} placeholder="Select city or airport…" />
                  </div>

                  <div className={styles.mobileField}>
                    <label className={styles.fieldLabel}>
                      <span className="material-icons-sharp" style={{ fontSize: '15px' }}>flag</span>
                      Drop Off Location
                    </label>
                    <CustomSelect value={dropoffCity} onChange={setDropoffCity} options={LOCATIONS} placeholder="Select city or airport…" />
                  </div>

                  {/* Two date pickers side by side */}
                  <div className={styles.mobileDateRow}>
                    <div className={styles.mobileField}>
                      <label className={styles.fieldLabel}>
                        <span className="material-icons-sharp" style={{ fontSize: '14px' }}>calendar_today</span>
                        Pick-Up Date
                      </label>
                      <div className={styles.dateInputWrapper}>
                        <DatePicker
                          selected={pickupDate}
                          onChange={handlePickupDateChange}
                          minDate={today}
                          dateFormat="MMM d, yyyy"
                          placeholderText="Select…"
                          className={styles.fieldDateInput}
                          wrapperClassName={styles.datepickerWrapper}
                          calendarClassName="bannerDatepicker"
                          showPopperArrow={false}
                          autoComplete="off"
                        />
                        <span className="material-icons-sharp" style={{ fontSize: '16px', color: '#9ca3af' }}>event</span>
                      </div>
                    </div>

                    <div className={styles.mobileField}>
                      <label className={styles.fieldLabel}>
                        <span className="material-icons-sharp" style={{ fontSize: '14px' }}>event_available</span>
                        Return Date
                      </label>
                      <div className={styles.dateInputWrapper}>
                        <DatePicker
                          selected={returnDate}
                          onChange={(date: Date | null) => setReturnDate(date)}
                          minDate={returnMinDate}
                          dateFormat="MMM d, yyyy"
                          placeholderText="Select…"
                          className={styles.fieldDateInput}
                          wrapperClassName={styles.datepickerWrapper}
                          calendarClassName="bannerDatepicker"
                          showPopperArrow={false}
                          autoComplete="off"
                        />
                        <span className="material-icons-sharp" style={{ fontSize: '16px', color: '#9ca3af' }}>event</span>
                      </div>
                    </div>
                  </div>

                  <button className={`${styles.searchBtn} ${styles.searchBtnFull}`}>
                    <span className="material-icons-sharp" style={{ fontSize: '20px' }}>search</span>
                    Search Cars
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile: closed state search CTA */}
          {!mobileOpen && (
            <div className={`${styles.mobileClosedCta} ${styles.mobileOnly}`}>
              <button className={`${styles.searchBtn} ${styles.searchBtnFull}`} onClick={() => setMobileOpen(true)}>
                <span className="material-icons-sharp" style={{ fontSize: '20px' }}>search</span>
                Search Cars
              </button>
            </div>
          )}

        </div>
      </motion.div>
    </section>
  );
};

export default Banner;