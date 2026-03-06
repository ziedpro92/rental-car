'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Calendar, MapPin, X } from 'lucide-react';
import styles from './SearchFilter.module.css';

interface SearchFilterProps {
  onClose: () => void;
}

export const SearchFilter: React.FC<SearchFilterProps> = ({ onClose }) => {
  const [differentReturnLocation, setDifferentReturnLocation] = useState(false);
  const [visible, setVisible] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Trigger entrance animation
    const t = requestAnimationFrame(() => setVisible(true));

    const handleClickOutside = (event: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      cancelAnimationFrame(t);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  return (
    <div
      ref={filterRef}
      className={`${styles.container} ${visible ? styles.visible : ''}`}
    >
      {/* Header */}
      <div className={styles.header}>
        <h3 className={styles.title}>Find Your Perfect Car</h3>
        <button onClick={onClose} className={styles.closeBtn} aria-label="Close">
          <X size={16} />
        </button>
      </div>

      {/* Fields */}
      <div className={styles.fields}>

        {/* Pickup location */}
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>Pickup Location</label>
          <div className={styles.fieldInput}>
            <MapPin size={16} className={styles.fieldIcon} />
            <input
              type="text"
              placeholder="City, Airport, or Address"
            />
          </div>
        </div>

        {/* Date grid */}
        <div className={styles.dateGrid}>
          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel}>Pickup Date</label>
            <div className={styles.fieldInput}>
              <Calendar size={16} className={styles.fieldIcon} />
              <input type="date" />
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel}>Return Date</label>
            <div className={styles.fieldInput}>
              <Calendar size={16} className={styles.fieldIcon} />
              <input type="date" />
            </div>
          </div>
        </div>

        {/* Different return location toggle */}
        <div className={styles.checkboxRow}>
          <input
            type="checkbox"
            id="different-location"
            checked={differentReturnLocation}
            onChange={() => setDifferentReturnLocation(prev => !prev)}
            className={styles.checkbox}
          />
          <label htmlFor="different-location" className={styles.checkboxLabel}>
            Different return location
          </label>
        </div>

        {/* Conditional return location field */}
        {differentReturnLocation && (
          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel}>Return Location</label>
            <div className={styles.fieldInput}>
              <MapPin size={16} className={styles.fieldIcon} />
              <input
                type="text"
                placeholder="City, Airport, or Address"
              />
            </div>
          </div>
        )}

        {/* Submit */}
        <button type="button" className={styles.submitBtn}>
          Find Available Cars
        </button>
      </div>
    </div>
  );
};

export default SearchFilter;