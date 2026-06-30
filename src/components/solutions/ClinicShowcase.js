"use client";

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './ClinicShowcase.module.css';
import {
  DentalIcon,
  DermatologyIcon,
  PlasticSurgeryIcon,
  EntIcon,
  NutritionIcon,
  PhysiotherapyIcon,
  EyeIcon
} from '@/components/ui/Vectors';

const clinics = [
  {
    key: 'dental',
    title: 'Dental Clinics',
    desc: 'Multi-location franchise tenant with isolated data and automated workflows.',
    features: [
      'Isolated Multi-Tenant Architecture',
      '10+ Role-Specific AI Dashboards',
      'Automated Location Websites'
    ],
    path: '/solutions/dental',
    colorTheme: 'teal',
    icon: <DentalIcon size={72} />,
    gradient: 'linear-gradient(135deg, rgba(7, 169, 150, 0.15) 0%, rgba(3, 94, 83, 0.05) 100%)',
    glowColor: 'rgba(7, 169, 150, 0.4)',
    ctaText: 'Explore Dental Workflows'
  },
  {
    key: 'dermatology',
    title: 'Dermatology Clinics',
    desc: 'Multi-location AI-first tenant for skin consultations, cosmetic procedures, and preventive care.',
    features: ['10+ Role-Specific AI Dashboards', 'Skin Imaging & Progress Tracking', 'Cosmetic Procedure Intelligence'],
    path: '/solutions/dermatology',
    colorTheme: 'teal',
    icon: <DermatologyIcon size={72} />,
    gradient: 'linear-gradient(135deg, rgba(7, 169, 150, 0.15) 0%, rgba(3, 94, 83, 0.05) 100%)',
    glowColor: 'rgba(7, 169, 150, 0.4)',
    ctaText: 'Explore Dermatology Workflows'
  },
  {
    key: 'plastic-surgery',
    title: 'Plastic Surgery',
    desc: 'AI-first aesthetic surgery tenant with OR intelligence, 3D simulation, photo recovery monitoring, and VIP management.',
    features: ['Pre-Op AI & 3D Simulation', 'Real-Time OR Intelligence', 'VIP & Marketing Engine'],
    path: '/solutions/plastic-surgery',
    colorTheme: 'teal',
    icon: <PlasticSurgeryIcon size={72} />,
    gradient: 'linear-gradient(135deg, rgba(7, 169, 150, 0.15) 0%, rgba(3, 94, 83, 0.05) 100%)',
    glowColor: 'rgba(7, 169, 150, 0.4)',
    ctaText: 'Explore Surgery Workflows'
  },
  {
    key: 'ent',
    title: 'ENT Clinics',
    desc: 'AI-first otolaryngology tenant for diagnostics, audiology, surgical coordination, and chronic ENT care.',
    features: ['Audiometry & Endoscopy Integration', 'Surgery AI Coordination', 'Hearing Health Tracking'],
    path: '/solutions/ent',
    colorTheme: 'teal',
    icon: <EntIcon size={72} />,
    gradient: 'linear-gradient(135deg, rgba(7, 169, 150, 0.15) 0%, rgba(3, 94, 83, 0.05) 100%)',
    glowColor: 'rgba(7, 169, 150, 0.4)',
    ctaText: 'Explore ENT Workflows'
  },
  {
    key: 'nutrition',
    title: 'Nutrition Clinics',
    desc: 'AI-first dietary health tenant for meal planning, wearable integration, supplement management, and virtual coaching.',
    features: ['AI Personalized Meal Planning', 'Real-Time Virtual Coaching', 'Wearable & Lab Integration'],
    path: '/solutions/nutrition',
    colorTheme: 'teal',
    icon: <NutritionIcon size={72} />,
    gradient: 'linear-gradient(135deg, rgba(7, 169, 150, 0.15) 0%, rgba(3, 94, 83, 0.05) 100%)',
    glowColor: 'rgba(7, 169, 150, 0.4)',
    ctaText: 'Explore Nutrition Workflows'
  },
  {
    key: 'physiotherapy',
    title: 'Physiotherapy',
    desc: 'AI-first rehabilitation tenant for therapy planning, home exercise adherence, and equipment management.',
    features: ['AI Therapy Optimization', 'Home Exercise & Adherence Tracking', 'Equipment & Room Intelligence'],
    path: '/solutions/physiotherapy',
    colorTheme: 'teal',
    icon: <PhysiotherapyIcon size={72} />,
    gradient: 'linear-gradient(135deg, rgba(7, 169, 150, 0.15) 0%, rgba(3, 94, 83, 0.05) 100%)',
    glowColor: 'rgba(7, 169, 150, 0.4)',
    ctaText: 'Explore Physio Workflows'
  },
  {
    key: 'eye-center',
    title: 'Eye Centers',
    desc: 'AI-first ophthalmology and optometry tenant for diagnostics, surgical coordination, and optical dispensing.',
    features: ['OCT & Retinal Imaging AI', 'Surgical Planning & Recovery', 'Optical Dispensing Workflow'],
    path: '/solutions/eye-center',
    colorTheme: 'teal',
    icon: <EyeIcon size={72} />,
    gradient: 'linear-gradient(135deg, rgba(7, 169, 150, 0.15) 0%, rgba(3, 94, 83, 0.05) 100%)',
    glowColor: 'rgba(7, 169, 150, 0.4)',
    ctaText: 'Explore Eye Center Workflows'
  }
];

export default function ClinicShowcase() {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollLimits = () => {
    const el = scrollContainerRef.current;
    if (el) {
      const tolerance = 5; // tolerance in pixels
      setCanScrollLeft(el.scrollLeft > tolerance);
      setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - tolerance);
    }
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener('scroll', checkScrollLimits);
      // Run once on load/resize
      checkScrollLimits();
      window.addEventListener('resize', checkScrollLimits);
    }
    return () => {
      if (el) el.removeEventListener('scroll', checkScrollLimits);
      window.removeEventListener('resize', checkScrollLimits);
    };
  }, []);

  const handleScroll = (direction) => {
    const el = scrollContainerRef.current;
    if (el) {
      const scrollAmount = el.clientWidth * 0.75;
      const targetScroll = el.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      el.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className={styles.showcaseWrapper}>
      {/* Scroll controls */}
      <div className={styles.controlsRow}>
        <span className={styles.dragHint}>Use arrows or swipe to explore</span>
        <div className={styles.buttonGroup}>
          <button
            onClick={() => handleScroll('left')}
            className={`${styles.navBtn} ${!canScrollLeft ? styles.disabled : ''}`}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
          >
            ←
          </button>
          <button
            onClick={() => handleScroll('right')}
            className={`${styles.navBtn} ${!canScrollRight ? styles.disabled : ''}`}
            disabled={!canScrollRight}
            aria-label="Scroll right"
          >
            →
          </button>
        </div>
      </div>

      {/* Main horizontally scrollable track */}
      <div
        ref={scrollContainerRef}
        className={styles.scrollTrack}
      >
        {clinics.map((clinic, index) => (
          <motion.div
            key={clinic.key}
            className={styles.cardContainer}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "0px -50px" }}
            transition={{
              duration: 0.4,
              delay: index * 0.05
            }}
          >
            <div className={styles.clinicCard}>
              {/* Title & Description */}
              <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>{clinic.title}</h3>
                <p className={styles.cardDesc}>{clinic.desc}</p>
              </div>

              {/* Bulleted list of key premium features */}
              <div className={styles.featuresSection}>
                <span className={styles.featuresHeading}>Key Features</span>
                <ul className={styles.featuresList}>
                  {clinic.features.map((feat, fIdx) => (
                    <li key={fIdx} className={styles.featureItem}>
                      <span className={styles.checkmark}>✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Link */}
              <div className={styles.cardFooter}>
                <Link href={clinic.path} className={styles.exploreLink}>
                  <span>{clinic.ctaText || "Explore Specialized EHR"}</span>
                  <span className={styles.arrow}>→</span>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
