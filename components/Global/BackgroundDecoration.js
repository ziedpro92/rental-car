'use client';
import styles from './BackgroundDecoration.module.css';

const BackgroundDecoration = () => {
  return (
    <div className={styles.decorativeElements}>
      <div className={`${styles.circle} ${styles.circle1}`} />
      <div className={`${styles.circle} ${styles.circle2}`} />
      <div className={`${styles.circle} ${styles.circle3}`} />
    </div>
  );
};

export default BackgroundDecoration;