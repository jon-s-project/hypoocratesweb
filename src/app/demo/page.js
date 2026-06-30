"use client";

import { useState, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './page.module.css';
import AnimateIn from '@/components/ui/AnimateIn';
import CustomSelect from '@/components/ui/CustomSelect';

const SPECIALTY_MAP = {
  "Dental Clinics": "dental",
  "Dermatology": "dermatology",
  "Plastic Surgery": "plastic-surgery",
  "ENT Clinics": "ent",
  "Nutrition Clinics": "nutrition",
  "Physiotherapy Clinics": "physiotherapy",
  "Eye Centers": "eye-center"
};

const SPECIALTY_REVERSE_MAP = {
  "dental": "Dental Clinics",
  "dermatology": "Dermatology",
  "plastic-surgery": "Plastic Surgery",
  "ent": "ENT Clinics",
  "nutrition": "Nutrition Clinics",
  "physiotherapy": "Physiotherapy Clinics",
  "eye-center": "Eye Centers"
};

const SCALE_MAP = {
  "Boutique (1-5 practitioners)": "1-5",
  "Group (6-20 practitioners)": "6-20",
  "Enterprise Scale (21-50 practitioners)": "21-50",
  "Regional System (50+ practitioners)": "50+"
};

const SCALE_REVERSE_MAP = {
  "1-5": "Boutique (1-5 practitioners)",
  "6-20": "Group (6-20 practitioners)",
  "21-50": "Enterprise Scale (21-50 practitioners)",
  "50+": "Regional System (50+ practitioners)"
};

const PLAN_MAP = {
  "Solo Practitioner Tier": "solo",
  "Group Practice Tier": "clinic",
  "Enterprise Health Tier": "enterprise"
};

const PLAN_REVERSE_MAP = {
  "solo": "Solo Practitioner Tier",
  "clinic": "Group Practice Tier",
  "enterprise": "Enterprise Health Tier"
};

const SPECIALTY_DATA = {
  dental: {
    label: "Dental Clinics",
    features: [
      "Dental SOAP templates & odontogram shorthand",
      "Intraoral camera image layout links",
      "Specialized tooth charting vocabulary"
    ],
    soloPrice: 149,
    clinicPrice: 399
  },
  dermatology: {
    label: "Dermatology",
    features: [
      "Visual lesion profiling & description logs",
      "High-res photo metadata syncing",
      "Dermatological diagnostic term libraries"
    ],
    soloPrice: 169,
    clinicPrice: 429
  },
  'plastic-surgery': {
    label: "Plastic Surgery",
    features: [
      "Clinical photography timeline tracking",
      "Aesthetic measurement note-taking formats",
      "High-security patient consent flows"
    ],
    soloPrice: 189,
    clinicPrice: 479
  },
  ent: {
    label: "ENT Clinics",
    features: [
      "Audiogram visual attachment links",
      "Otoscopic record timeline sync",
      "Specialized nasal/throat terminology"
    ],
    soloPrice: 149,
    clinicPrice: 389
  },
  nutrition: {
    label: "Nutrition Clinics",
    features: [
      "Meal plan and macro intake mapping",
      "Body composition chart updates",
      "Caloric intake metric analysis"
    ],
    soloPrice: 129,
    clinicPrice: 329
  },
  physiotherapy: {
    label: "Physiotherapy Clinics",
    features: [
      "Range of motion measurement tracking",
      "Custom exercise routine presets",
      "Musculoskeletal chart notes"
    ],
    soloPrice: 139,
    clinicPrice: 349
  },
  'eye-center': {
    label: "Eye Centers",
    features: [
      "Refractive prescription chart templates",
      "Visual acuity test record linking",
      "Ophthalmoscopy text shorthand"
    ],
    soloPrice: 159,
    clinicPrice: 419
  }
};

export default function Demo() {
  const [billingCycle, setBillingCycle] = useState('annual'); // 'annual' | 'monthly'
  const [specialty, setSpecialty] = useState('dental');
  const [selectedPlan, setSelectedPlan] = useState('clinic');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    clinicName: '',
    specialty: 'dental',
    clinicSize: '6-20',
    selectedPlan: 'clinic',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const formRef = useRef(null);
  const scrollContainerRef = useRef(null);

  const handleScrollRow = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -220 : 220;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handlePlanSelect = (planType) => {
    setSelectedPlan(planType);
    setFormData(prev => ({
      ...prev,
      selectedPlan: planType
    }));
    
    // Smooth scroll to form
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSpecialtyChange = (specKey) => {
    setSpecialty(specKey);
    setFormData(prev => ({
      ...prev,
      specialty: specKey
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Format subject & body for mailto link
    const subject = encodeURIComponent(`Hypoocrates Demo Request - ${formData.clinicName}`);
    const body = encodeURIComponent(
      `Hello Hypoocrates Team,\n\n` +
      `I would like to request a live demo session. Here are my details:\n\n` +
      `- Name: ${formData.name}\n` +
      `- Email: ${formData.email}\n` +
      `- Clinic Name: ${formData.clinicName}\n` +
      `- Specialty: ${SPECIALTY_DATA[formData.specialty]?.label || formData.specialty}\n` +
      `- Clinic Size: ${formData.clinicSize} practitioners\n` +
      `- Chosen Plan: ${formData.selectedPlan.toUpperCase()} (Billed ${billingCycle.toUpperCase()})\n` +
      `- Requirements/Message: ${formData.message || 'None specified'}\n\n` +
      `Please let me know your availability for a call.\n\n` +
      `Best regards,\n` +
      `${formData.name}`
    );

    // Open mailto link
    window.location.href = `mailto:hypoocrates@gmail.com?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (name === 'specialty') {
      setSpecialty(value);
    }
    if (name === 'clinicSize') {
      if (value === '1-5') {
        setSelectedPlan('solo');
        setFormData(prev => ({ ...prev, selectedPlan: 'solo', clinicSize: value }));
      } else if (value === '6-20' || value === '21-50') {
        setSelectedPlan('clinic');
        setFormData(prev => ({ ...prev, selectedPlan: 'clinic', clinicSize: value }));
      } else {
        setSelectedPlan('enterprise');
        setFormData(prev => ({ ...prev, selectedPlan: 'enterprise', clinicSize: value }));
      }
    }
  };

  const currentData = SPECIALTY_DATA[specialty] || SPECIALTY_DATA.general;
  const isAnnual = billingCycle === 'annual';
  
  // Calculate price dynamically
  const getSoloPrice = () => {
    const base = currentData.soloPrice;
    return isAnnual ? Math.round(base * 0.8) : base;
  };

  const getClinicPrice = () => {
    const base = currentData.clinicPrice;
    return isAnnual ? Math.round(base * 0.8) : base;
  };

  return (
    <div className={styles.page}>
      {/* Hero Header */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <h1 className={styles.title}>
              Invest in your Clinic’s Focus.<br />Delegate the Documentation.
            </h1>
            <p className={styles.subtitle}>
              Hypoocrates is not a billing expense—it is a time multiplier. Reclaim 12+ hours every single week per practitioner, streamline EHR syncs, and put patient care first.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Pricing Matrix Container */}
      <section className={styles.container}>
        {/* Interactive Selector Header */}
        <div className={styles.pricingConfigurator}>
          <AnimateIn className={styles.configuratorHeader}>
            <div className={styles.scrollHeader}>
              <h3 className={styles.configLabel}>1. Select your clinical domain:</h3>
              <div className={styles.scrollNav}>
                <button type="button" onClick={() => handleScrollRow('left')} className={styles.scrollNavBtn} aria-label="Scroll left">←</button>
                <button type="button" onClick={() => handleScrollRow('right')} className={styles.scrollNavBtn} aria-label="Scroll right">→</button>
              </div>
            </div>
            <div ref={scrollContainerRef} className={styles.specialtyScrollWrapper}>
              {Object.keys(SPECIALTY_DATA).map((key) => (
                <button
                  key={key}
                  onClick={() => handleSpecialtyChange(key)}
                  className={`${styles.specialtyCard} ${specialty === key ? styles.specialtyCardActive : ''}`}
                >
                  <span className={styles.specialtyLabel}>{SPECIALTY_DATA[key].label}</span>
                </button>
              ))}
            </div>
          </AnimateIn>

          <AnimateIn delay={0.1} className={styles.billingToggleContainer}>
            <h3 className={styles.configLabel}>Billing Interval</h3>
            <div className={styles.segmentedControl}>
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`${styles.segmentBtn} ${billingCycle === 'monthly' ? styles.segmentBtnActive : ''}`}
              >
                Billed Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`${styles.segmentBtn} ${billingCycle === 'annual' ? styles.segmentBtnActive : ''}`}
              >
                Billed Annually
                <span className={styles.savingsBadge}>Save 20%</span>
              </button>
            </div>
          </AnimateIn>
        </div>

        {/* Pricing Plan Cards Grid */}
        <div className={styles.plansGrid}>
          {/* Card 1: Solo Practitioner */}
          <AnimateIn delay={0.15} className={styles.cardWrapper}>
            <div className={`${styles.planCard} ${selectedPlan === 'solo' ? styles.planCardActive : ''}`}>
              <div className={styles.cardHeader}>
                <h4 className={styles.planTitle}>Solo Practitioner</h4>
                <p className={styles.planTagline}>Reclaim your evenings. Stop typing charts after-hours.</p>
              </div>

              <div className={styles.priceContainer}>
                <span className={styles.currency}>$</span>
                <span className={styles.price}>{getSoloPrice()}</span>
                <span className={styles.period}>/month</span>
              </div>
              <p className={styles.psychologicalPricingSub}>
                Billed {billingCycle === 'annual' ? 'annually' : 'monthly'}. Pays for itself in just 2 patient appointments.
              </p>

              <div className={styles.divider}></div>

              <ul className={styles.featuresList}>
                <li><strong>1</strong> dedicated practitioner license</li>
                <li>Ambient SOAP dictation & clinical note writer</li>
                <li>Real-time automated medical coding (ICD-10/CPT)</li>
                <li>Historical timeline & record extraction</li>
                {currentData.features.map((feat, idx) => (
                  <li key={idx} className={styles.dynamicFeature}>✓ {feat}</li>
                ))}
                <li>Basic EHR demographics sync</li>
                <li>Standard email support</li>
              </ul>

              <button
                onClick={() => handlePlanSelect('solo')}
                className={`${styles.cardBtn} ${selectedPlan === 'solo' ? styles.cardBtnActive : ''}`}
              >
                Choose Solo Plan
              </button>
            </div>
          </AnimateIn>

          {/* Card 2: Recommended Clinic Plan */}
          <AnimateIn delay={0.2} className={styles.cardWrapper}>
            <div className={`${styles.planCard} ${styles.planCardRecommended} ${selectedPlan === 'clinic' ? styles.planCardActive : ''}`}>
              <div className={styles.badgeRecommended}>Most Popular</div>
              <div className={styles.cardHeader}>
                <h4 className={styles.planTitle}>Group Practice</h4>
                <p className={styles.planTagline}>
                  Standardize charting quality & maximize patient throughput across staff.
                </p>
              </div>

              <div className={styles.priceContainer}>
                <span className={styles.currency}>$</span>
                <span className={styles.price}>{getClinicPrice()}</span>
                <span className={styles.period}>/month</span>
              </div>
              <p className={styles.psychologicalPricingSub}>
                Billed {billingCycle === 'annual' ? 'annually' : 'monthly'}. Boosts patient throughput by 18% in 30 days.
              </p>

              <div className={styles.divider}></div>

              <ul className={styles.featuresList}>
                <li><strong>2 to 20</strong> practitioner licenses</li>
                <li>All Solo features included</li>
                <li><strong>Receptionist AI:</strong> booking bot & automated intakes</li>
                <li><strong>Billing & Claims AI:</strong> real-time claim validation</li>
                {currentData.features.map((feat, idx) => (
                  <li key={idx} className={styles.dynamicFeature}>✓ {feat}</li>
                ))}
                <li>Bi-directional EHR integration (Writebacks)</li>
                <li>Priority onboarding & custom specialty templates</li>
              </ul>

              <button
                onClick={() => handlePlanSelect('clinic')}
                className={`${styles.cardBtn} ${styles.cardBtnRecommended}`}
              >
                Choose Clinic Plan
              </button>
            </div>
          </AnimateIn>

          {/* Card 3: Enterprise */}
          <AnimateIn delay={0.25} className={styles.cardWrapper}>
            <div className={`${styles.planCard} ${selectedPlan === 'enterprise' ? styles.planCardActive : ''}`}>
              <div className={styles.cardHeader}>
                <h4 className={styles.planTitle}>Enterprise Health</h4>
                <p className={styles.planTagline}>Full HIPAA compliance control, custom integrations, and dedicated SLA.</p>
              </div>

              <div className={styles.priceContainer}>
                <span className={styles.price}>Custom</span>
              </div>
              <p className={styles.psychologicalPricingSub}>
                Volume discounts available for 20+ practitioners and hospital networks.
              </p>

              <div className={styles.divider}></div>

              <ul className={styles.featuresList}>
                <li><strong>Unlimited</strong> practitioner licenses & branches</li>
                <li>All Group Practice features included</li>
                <li><strong>Operations AI:</strong> smart routing & inventory alerts</li>
                <li>Custom HL7 / FHIR EHR database bridges</li>
                <li>Custom-trained localized ambient dictation models</li>
                <li>Enterprise BAA & full HIPAA/GDPR security controls</li>
                <li>24/7 dedicated account manager & support SLA</li>
              </ul>

              <button
                onClick={() => handlePlanSelect('enterprise')}
                className={styles.cardBtn}
              >
                Contact Implementation
              </button>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Demo Booking Form Area */}
      <section ref={formRef} className={`${styles.container} ${styles.formSection}`}>
        <AnimateIn>
          <h2 className={styles.formSectionTitle}>2. Book your Implementation Demo</h2>
          <p className={styles.formSectionSubtitle}>
            Our clinical workflow specialists will run a live, personalized simulation using your specific specialty EHR template. Let's configure your setup.
          </p>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <div className={styles.formWrapper}>
            {submitted ? (
              <div className={styles.successWrapper}>
                <div className={styles.successIcon}>✓</div>
                <h2 className={styles.successTitle}>Demo Requested!</h2>
                <p className={styles.successText}>
                  Thank you, {formData.name}. We have configured your request for the <strong>{formData.selectedPlan.toUpperCase()}</strong> tier ({SPECIALTY_DATA[formData.specialty]?.label}). Check your inbox—our onboarding specialist will reach out shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.label}>Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Dr. Sarah Jenkins"
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="email" className={styles.label}>Clinical Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="s.jenkins@healthclinic.com"
                      className={styles.input}
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="clinicName" className={styles.label}>Clinic Name</label>
                    <input
                      type="text"
                      id="clinicName"
                      name="clinicName"
                      required
                      value={formData.clinicName}
                      onChange={handleChange}
                      placeholder="Apex Health Center"
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="specialty" className={styles.label}>Specialty focus</label>
                    <CustomSelect
                      value={SPECIALTY_REVERSE_MAP[formData.specialty]}
                      onChange={(selectedText) => {
                        const specKey = SPECIALTY_MAP[selectedText];
                        setSpecialty(specKey);
                        setFormData(prev => ({
                          ...prev,
                          specialty: specKey
                        }));
                      }}
                      options={Object.keys(SPECIALTY_MAP)}
                      placeholder="Select Specialty"
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="clinicSize" className={styles.label}>Clinic Scale</label>
                    <CustomSelect
                      value={SCALE_REVERSE_MAP[formData.clinicSize]}
                      onChange={(selectedText) => {
                        const scaleVal = SCALE_MAP[selectedText];
                        let planVal = 'clinic';
                        if (scaleVal === '1-5') {
                          planVal = 'solo';
                        } else if (scaleVal === '6-20' || scaleVal === '21-50') {
                          planVal = 'clinic';
                        } else {
                          planVal = 'enterprise';
                        }
                        setSelectedPlan(planVal);
                        setFormData(prev => ({
                          ...prev,
                          clinicSize: scaleVal,
                          selectedPlan: planVal
                        }));
                      }}
                      options={Object.keys(SCALE_MAP)}
                      placeholder="Select Clinic Scale"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="selectedPlan" className={styles.label}>Configured Pricing Tier</label>
                    <CustomSelect
                      value={PLAN_REVERSE_MAP[formData.selectedPlan]}
                      onChange={(selectedText) => {
                        const planVal = PLAN_MAP[selectedText];
                        setSelectedPlan(planVal);
                        setFormData(prev => ({
                          ...prev,
                          selectedPlan: planVal
                        }));
                      }}
                      options={Object.keys(PLAN_MAP)}
                      placeholder="Select Pricing Tier"
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.label}>EHR Infrastructure & Goals (Optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="We use Epic/Athena/DrChrono. We want to decrease SOAP note delays..."
                    className={styles.textarea}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={styles.submitBtn}
                >
                  {isSubmitting ? 'Requesting Demo Call...' : 'Book Live Implementation Demo'}
                </button>
              </form>
            )}
          </div>
        </AnimateIn>
      </section>
    </div>
  );
}
