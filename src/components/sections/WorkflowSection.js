"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './WorkflowSection.module.css';
import { workflowSteps } from '@/lib/data';

export default function WorkflowSection() {
  const scrollContainerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeCard, setActiveCard] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Monitor scroll progress to update progress bar and active card index
  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const { scrollLeft, scrollWidth, clientWidth } = container;

    // Calculate progress fraction (0 to 1)
    const maxScroll = scrollWidth - clientWidth;
    const progress = maxScroll > 0 ? scrollLeft / maxScroll : 0;
    setScrollProgress(progress);

    // Update button disabled states
    const tolerance = 5;
    setCanScrollLeft(scrollLeft > tolerance);
    setCanScrollRight(maxScroll > 0 && scrollLeft < maxScroll - tolerance);

    // Find the card closest to the left edge of the container
    const children = Array.from(container.children);
    let closestIndex = 0;
    let minDistance = Infinity;

    children.forEach((child, idx) => {
      const distance = Math.abs(child.offsetLeft - container.offsetLeft - scrollLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = idx;
      }
    });

    setActiveCard(closestIndex);
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      handleScroll();
      window.addEventListener('resize', handleScroll);
    }
    return () => {
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollToIndex = (index) => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const cardElements = container.children;
    if (cardElements[index]) {
      container.scrollTo({
        left: cardElements[index].offsetLeft - container.offsetLeft,
        behavior: 'smooth'
      });
    }
  };

  const slideNext = () => {
    const nextIdx = Math.min(activeCard + 1, workflowSteps.length - 1);
    scrollToIndex(nextIdx);
  };

  const slidePrev = () => {
    const prevIdx = Math.max(activeCard - 1, 0);
    scrollToIndex(prevIdx);
  };

  // Render minimalist text info inside each step card
  const renderCardWidget = (index) => {
    switch (index) {
      case 0: // Booking
        return (
          <div className={styles.minimalTextWidget}>
            <span className={styles.metaText}>Confirmed via Portal</span>
          </div>
        );
      case 1: // Smart Routing
        return (
          <div className={styles.minimalTextWidget}>
            <span className={styles.metaText}>Clinic → Dr. S.</span>
          </div>
        );
      case 2: // File Summary
        return (
          <div className={styles.minimalTextWidget}>
            <div className={styles.metaTextList}>
              <span>Intake Forms</span>
              <span className={styles.metaSeparator}>•</span>
              <span>12 Records</span>
              <span className={styles.metaSeparator}>•</span>
              <span>Vitals Summary</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>

        {/* Minimal Header with slide controls */}
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <h2 className={styles.title}>The Automated Clinical Journey</h2>
          </div>
          <div className={styles.navControls}>
            <button
              onClick={slidePrev}
              disabled={!canScrollLeft}
              className={styles.navArrow}
              aria-label="Previous step"
            >
              ←
            </button>
            <button
              onClick={slideNext}
              disabled={!canScrollRight}
              className={styles.navArrow}
              aria-label="Next step"
            >
              →
            </button>
          </div>
        </div>

        {/* Horizontal swiping grid container */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className={styles.horizontalSwipeTrack}
        >
          {workflowSteps.map((step, idx) => {
            const isActive = activeCard === idx;
            return (
              <div
                key={idx}
                className={`${styles.stepCard} ${isActive ? styles.stepCardActive : ''}`}
                onClick={() => scrollToIndex(idx)}
              >
                <div className={`${styles.stepNumber} ${isActive ? styles.stepNumberActive : ''}`}>
                  {idx + 1}
                </div>

                <h3 className={styles.cardTitle}>{step.title}</h3>
                <p className={styles.cardDesc}>{step.description}</p>

                {renderCardWidget(idx)}
              </div>
            );
          })}
        </div>

        {/* Bottom progress bar tracking horizontal scroll */}
        <div className={styles.progressTracker}>
          <div
            className={styles.progressBarFill}
            style={{ width: `${(scrollProgress * 80) + 20}%` }}
          ></div>
        </div>

      </div>
    </section>
  );
}
