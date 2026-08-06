"use client";

import { useState, useRef, useEffect } from 'react';
import styles from './page.module.css';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import AnimateIn from '@/components/ui/AnimateIn';

export default function NutritionSolutionPage() {
  const [activeCategory, setActiveCategory] = useState('clinical');
  const [activeRole, setActiveRole] = useState('nutritionist');
  const [activeJourneyStep, setActiveJourneyStep] = useState(0);

  const agentsScrollRef = useRef(null);
  const [canScrollAgentsLeft, setCanScrollAgentsLeft] = useState(false);
  const [canScrollAgentsRight, setCanScrollAgentsRight] = useState(true);

  const [isDragActive, setIsDragActive] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftStart, setScrollLeftStart] = useState(0);

  const checkAgentsScrollLimits = () => {
    const el = agentsScrollRef.current;
    if (el) {
      const tolerance = 1;
      setCanScrollAgentsLeft(el.scrollLeft > tolerance);
      setCanScrollAgentsRight(el.scrollLeft < el.scrollWidth - el.clientWidth - tolerance);
    }
  };

  useEffect(() => {
    const el = agentsScrollRef.current;
    if (el) {
      el.addEventListener('scroll', checkAgentsScrollLimits);
      checkAgentsScrollLimits();
      window.addEventListener('resize', checkAgentsScrollLimits);
    }
    return () => {
      if (el) el.removeEventListener('scroll', checkAgentsScrollLimits);
      window.removeEventListener('resize', checkAgentsScrollLimits);
    };
  }, []);

  const handleAgentsScroll = (direction) => {
    const el = agentsScrollRef.current;
    if (el) {
      const scrollAmount = el.clientWidth * 0.75;
      const targetScroll = el.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      el.scrollTo({ left: targetScroll, behavior: 'smooth' });
    }
  };

  const handleMouseDown = (e) => {
    const el = agentsScrollRef.current;
    if (!el) return;
    setIsDragActive(true);
    el.style.scrollBehavior = 'auto';
    setStartX(e.pageX - el.offsetLeft);
    setScrollLeftStart(el.scrollLeft);
  };

  const handleMouseLeave = () => {
    if (!isDragActive) return;
    setIsDragActive(false);
    const el = agentsScrollRef.current;
    if (el) el.style.scrollBehavior = 'smooth';
  };

  const handleMouseUp = () => {
    if (!isDragActive) return;
    setIsDragActive(false);
    const el = agentsScrollRef.current;
    if (el) el.style.scrollBehavior = 'smooth';
  };

  const handleMouseMove = (e) => {
    if (!isDragActive) return;
    e.preventDefault();
    const el = agentsScrollRef.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX) * 1.5;
    el.scrollLeft = scrollLeftStart - walk;
    checkAgentsScrollLimits();
  };

  const categories = [
    { id: 'clinical', name: 'Clinical & Wellness', roles: ['nutritionist', 'dietitianassistant', 'wellnesscoach'] },
    { id: 'frontoffice', name: 'Front Desk & Operations', roles: ['receptionist'] },
    { id: 'management', name: 'Management & Ops', roles: ['manager', 'itadmin'] }
  ];

  const parentSaaSClinics = [
    { name: 'Dental', active: false },
    { name: 'Dermatology', active: false },
    { name: 'ENT', active: false },
    { name: 'Nutrition', active: true },
    { name: 'Physiotherapy', active: false }
  ];

  const rolesData = {
    manager: {
      title: 'Clinic Manager / Admin',
      category: 'Management & Admin',
      dashboard: 'Multi-location overview for all nutrition branches, staff schedules and performance metrics, revenue and billing analytics, patient flow statistics, supplement and meal-kit inventory levels, and appointment occupancy charts per location.',
      agentName: 'Operations AI',
      agentFuncs: 'Predicts peak consultation hours and recommends staffing adjustments, forecasts revenue trends from consultation and supplement sales data, generates low-inventory alerts for supplements and meal-kit components, compares branch efficiency and patient outcome metrics, and flags underperforming locations for intervention.'
    },
    nutritionist: {
      title: 'Nutritionist / Dietitian',
      category: 'Clinical Staff',
      dashboard: 'Individual patient profiles with full health history, integrated lab results and vitals (BMI, blood markers, vitamin levels), meal plan creation and modification tools, supplement prescription management, consultation appointment calendar, and progress dashboards tracking weight, macros, and nutrient intake over time.',
      agentName: 'Clinical AI',
      agentFuncs: 'Generates personalized meal plans based on health goals, allergies, lab results, and dietary preferences, flags nutrient deficiencies and high-risk health trends, predicts patient adherence and suggests proactive interventions, integrates wearable activity data to refine dietary recommendations, and generates automated progress reports for follow-up consultations.'
    },
    dietitianassistant: {
      title: 'Dietitian Assistant / Intern',
      category: 'Clinical Staff',
      dashboard: 'Assigned patient list with supervised consultation notes, meal plan preparation checklists, lab result summaries for review, and daily task queue managed under senior dietitian oversight.',
      agentName: 'Clinical AI',
      agentFuncs: 'Auto-generates meal preparation guides and checklist templates, flags patients requiring urgent senior review, assists in drafting plan updates for nutritionist approval, and highlights any logged patient data that deviates significantly from the prescribed plan.'
    },
    wellnesscoach: {
      title: 'Fitness / Wellness Coach',
      category: 'Clinical & Wellness',
      dashboard: 'Patient fitness and activity logs integrated with dietary plans, exercise session schedule and notes, progress analytics linking dietary compliance with fitness outcomes, and wearable data sync panel.',
      agentName: 'Wellness AI',
      agentFuncs: 'Integrates activity data from wearables and fitness apps to provide holistic health recommendations, alerts the nutritionist if diet and exercise compliance falls below target thresholds, suggests group wellness challenges to improve engagement, and coordinates activity plan adjustments with Clinical AI when dietary changes are made.'
    },
    receptionist: {
      title: 'Receptionist / Front Desk',
      category: 'Front Office',
      dashboard: 'Appointment scheduling and rescheduling calendar, patient intake forms and onboarding queue, billing and insurance claim management, follow-up reminders tracker, and cancellation and no-show log.',
      agentName: 'Assistant AI',
      agentFuncs: 'Auto-schedules appointments and suggests optimal slots based on nutritionist availability, sends automated reminders for upcoming consultations, supplement intake, and hydration check-ins, flags missed or repeatedly cancelled appointments to the clinic manager, and assists with insurance coverage verification and payment status tracking.'
    },
    itadmin: {
      title: 'IT Admin / SysAdmin',
      category: 'Operations & IT',
      dashboard: 'System health metrics, encrypted patient data storage status, user access control logs, HIPAA compliance audit trail, wearable and health app integration monitoring, and backup schedules.',
      agentName: 'IT AI',
      agentFuncs: 'Monitors connectivity integrity for all wearable and health app integrations (Apple Health, Fitbit, Garmin), detects security anomalies and unauthorized access patterns, ensures HIPAA and GDPR compliance for patient dietary and health records, and auto-resolves minor platform performance issues before they impact consultations.'
    }
  };

  const patientJourney = [
    {
      title: '1. Registration & Health Assessment',
      detail: 'Patient creates an account via web or app and completes a comprehensive health intake form: medical history, allergies, dietary preferences, activity level, lifestyle habits, and wellness goals. Clinical AI pre-analyzes the submission and prepares a baseline health profile before the first consultation.'
    },
    {
      title: '2. Consultation Booking',
      detail: 'Patient books an in-clinic or virtual session. Assistant AI suggests optimal slots based on nutritionist availability and predicted clinic load. A pre-consultation dietary questionnaire is auto-sent, and any existing lab results or wearable data are pulled into the nutritionist dashboard before the appointment.'
    },
    {
      title: '3. Consultation & Baseline Plan',
      detail: 'Nutritionist reviews Clinical AI analysis alongside patient history, lab results, and goals. AI suggests a personalized baseline meal plan with macros, calorie targets, and supplement recommendations. The nutritionist reviews, adjusts, and approves the plan, which is instantly published to the patient portal and app.'
    },
    {
      title: '4. Meal Tracking & Daily Coaching',
      detail: 'Patient logs meals, supplements, hydration, and activity via the app. Virtual Coaching AI performs real-time nutritional analysis, flags deviations from the plan, and sends motivational nudges and micro-adjustments (e.g., "Add 30g protein at dinner today"). Daily engagement data surfaces on the nutritionist dashboard.'
    },
    {
      title: '5. Follow-Up & Plan Adjustment',
      detail: 'Nutritionist reviews Clinical AI-generated progress reports before each follow-up. AI highlights stagnation, regression, or emerging deficiencies, and suggests specific plan modifications. Wellness Coach is notified of any activity-diet misalignments. Updated plan is pushed to the patient portal immediately after approval.'
    },
    {
      title: '6. Reporting, Supplements & Long-Term Monitoring',
      detail: 'Patient receives progress dashboards showing calorie trends, macro balance, weight trajectory, and lab improvements. Supplement reminders and prescription renewals are automated. Clinical AI monitors long-term dietary adherence trends and proactively alerts the nutritionist if health markers suggest intervention is needed.'
    }
  ];

  const aiAgentsList = [
    { name: 'Clinical AI', func: 'Analyzes lab results, dietary logs, and wearable data to generate personalized meal plans, flag deficiencies, and predict adherence and health outcomes.', interacts: 'Virtual Coaching AI, Operations AI, Assistant AI' },
    { name: 'Virtual Coaching AI', func: 'Interacts directly with patients — analyzes daily meal logs, sends motivational nudges, flags deviations, and suggests real-time micro-adjustments to the meal plan.', interacts: 'Clinical AI, Patient Portal' },
    { name: 'Wellness AI', func: 'Integrates wearable and fitness activity data, aligns exercise plans with dietary goals, and alerts the nutritionist when compliance drops below thresholds.', interacts: 'Clinical AI, Operations AI' },
    { name: 'Assistant AI', func: 'Auto-schedules appointments, sends reminders for consultations and supplement intake, flags missed sessions, and assists with insurance verification.', interacts: 'Operations AI, Receptionist dashboard' },
    { name: 'Operations AI', func: 'Predicts peak consultation hours, recommends staffing adjustments, tracks supplement inventory, and compares branch performance metrics franchise-wide.', interacts: 'All staff dashboards' },
    { name: 'IT AI', func: 'Monitors wearable integrations and data pipeline health, detects security anomalies, and maintains HIPAA/GDPR compliance across all patient dietary records.', interacts: 'All staff dashboards' }
  ];

  const differentiators = [
    { title: 'AI-Personalized Meal Planning', desc: 'Clinical AI generates fully individualized meal plans from lab data, allergies, goals, and lifestyle — updated dynamically as patient progress is tracked and new data arrives.' },
    { title: 'Real-Time Virtual Coaching', desc: 'Virtual Coaching AI acts as a 24/7 dietary coach — logging meals, sending nudges, flagging gaps, and delivering micro-adjustments between consultations without nutritionist intervention.' },
    { title: 'Wearable & Health App Integration', desc: 'Wellness AI ingests data from Apple Health, Fitbit, Garmin, and other platforms — combining activity and biometric data with dietary logs for a truly holistic nutrition picture.' },
    { title: 'Multi-Location Supplement Management', desc: 'Operations AI tracks supplement stock across all branches, predicts reorder needs based on patient prescriptions, and ensures no clinic runs low on critical inventory.' }
  ];

  const nutritionAgentBadges = ['Clinical AI', 'Virtual Coaching AI', 'Wellness AI', 'Assistant AI', 'Operations AI', 'IT AI'];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBg}></div>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <h1 className={styles.title}>Nutrition Clinic Tenant</h1>
            <p className={styles.subtitle}>
              An AI-first, multi-location nutrition and dietary health solution — managing consultations, personalized meal planning, supplement tracking, wearable integration, and long-term wellness monitoring as an isolated sub-tenant under the Hypoocrates SaaS.
            </p>
            <div className={styles.actions}>
              <Button href="/demo" variant="primary">Request Live Demo</Button>
              <Button href="/contact" variant="secondary">Contact Sales</Button>
            </div>
          </AnimateIn>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Parent SaaS Integration</h2>
            <p className={styles.sectionSubtitle}>
              Hypoocrates hosts specialized clinic tenants under one shared framework. The Nutrition Tenant operates in full data isolation while leveraging shared authentication, unified billing, and cross-specialty referral pathways — so a patient visiting the eye center can be referred to nutrition for diet-related vision health.
            </p>
          </div>
          <div className={styles.saasGrid}>
            <Card className={styles.saasCard}>
              <h3>Parent SaaS Platform</h3>
              <p>Provides global infrastructure: authentication, HIPAA/GDPR compliance, centralized billing, and a unified patient profile accessible across all connected specialties with per-tenant access control.</p>
              <div className={styles.specialtiesList}>
                {parentSaaSClinics.map((spec, i) => (
                  <span key={i} className={`${styles.pill} ${spec.active ? styles.activePill : ''}`}>
                    {spec.name}{spec.active ? ' (Active Tenant)' : ''}
                  </span>
                ))}
              </div>
            </Card>
            <Card className={styles.saasCard}>
              <h3>Nutrition Sub-Tenant</h3>
              <ul className={styles.featureList}>
                <li><strong>Isolated Data Scopes:</strong> Separate meal plans, dietary logs, lab results, supplement records, and billing per location.</li>
                <li><strong>Multi-Location Support:</strong> Franchise branches with unified admin override, KPI comparison, and centralized AI models for cross-location insights.</li>
                <li><strong>Cross-Specialty Referrals:</strong> Nutritionist can receive referrals from ophthalmology, ENT, or dermatology — and refer patients to physiotherapy for exercise planning.</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.altBg}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Multi-Level Architecture</h2>
            <p className={styles.sectionSubtitle}>How nutrition clinics, branches, and AI agents are layered within the platform.</p>
          </div>
          <div className={styles.showcaseArchitecture}>

            <div className={styles.archTier}>
              <div className={styles.tierTitleBadge}>Tier 1: Unified Franchise Management</div>
              <div className={styles.archGrid}>
                <div className={styles.archShowcaseCard}>
                  <h4>Admin Control Portal</h4>
                  <p>Single login admin override to manage staff access, service and supplement menus, meal program rollouts, and consolidated performance metrics across all nutrition clinic locations.</p>
                </div>
                <div className={styles.archShowcaseCard}>
                  <h4>Consolidated Analytics</h4>
                  <p>Aggregates consultation revenue, supplement sales, patient adherence rates, meal plan success metrics, and staff performance scores franchise-wide.</p>
                </div>
                <div className={styles.archShowcaseCard}>
                  <h4>Operations AI</h4>
                  <p>Franchise-wide predictive engine that forecasts patient load, optimizes cross-branch staffing, monitors supplement inventory, and compares patient outcome metrics per location.</p>
                </div>
              </div>
            </div>

            <div className={styles.tierDividerLine}>
              <span className={styles.dividerArrow}>↓</span>
            </div>

            <div className={styles.archTier}>
              <div className={styles.tierTitleBadge}>Tier 2: Isolated Branch Locations</div>
              <div className={styles.archGrid}>
                <div className={`${styles.archShowcaseCard} ${styles.branchActiveBorder}`}>
                  <span className={styles.activePillTag}>Location 1 (Branch A)</span>
                  <div className={styles.branchSubGrid}>
                    <div className={styles.branchSubCard}>
                      <h5>Isolated SQL database</h5>
                      <p>Separate meal plans, dietary logs, lab results, supplement prescriptions, and billing — zero data bleed between locations.</p>
                    </div>
                    <div className={styles.branchSubCard}>
                      <h5>Automated branch website</h5>
                      <p>Public portal with AI booking chatbot, nutritionist profiles, virtual consultation options, and online health intake forms.</p>
                    </div>
                  </div>
                  <div className={styles.archSubRowLine}></div>
                  <div className={styles.branchStaffRow}>
                    <span>Nutritionist Terminal</span>
                    <span>Receptionist Terminal</span>
                    <span>Wellness Coach Terminal</span>
                    <span>Patient App Portal</span>
                  </div>
                </div>
                <div className={`${styles.archShowcaseCard} ${styles.branchActiveBorder}`}>
                  <span className={styles.activePillTag}>Location 2 (Branch B)</span>
                  <div className={styles.branchSubGrid}>
                    <div className={styles.branchSubCard}>
                      <h5>Isolated SQL database</h5>
                      <p>HIPAA-compliant storage for all dietary health records, lab integrations, and supplement transaction data with full audit trail.</p>
                    </div>
                    <div className={styles.branchSubCard}>
                      <h5>Automated branch website</h5>
                      <p>Synced consultation calendar, supplement store, group wellness session booking, and patient progress portal.</p>
                    </div>
                  </div>
                  <div className={styles.archSubRowLine}></div>
                  <div className={styles.branchStaffRow}>
                    <span>Nutritionist Terminal</span>
                    <span>Dietitian Assistant</span>
                    <span>Wellness Coach Terminal</span>
                    <span>Billing Terminal</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.tierDividerLine}>
              <span className={styles.dividerArrow}>↓</span>
            </div>

            <div className={styles.archTier}>
              <div className={styles.tierTitleBadge}>Tier 3: Branch-Specific AI Orchestrator</div>
              <div className={styles.agentsShowcaseRow}>
                {nutritionAgentBadges.map((agent, i) => (
                  <div key={i} className={styles.agentShowcaseBadge}>
                    <span>{agent}</span>
                  </div>
                ))}
              </div>
              <p className={styles.archFlowDescription}>
                AI Agents communicate in real-time via the Orchestrator — e.g. Virtual Coaching AI detects a patient logging consistently low protein intake, Clinical AI flags a potential deficiency risk, and the nutritionist receives an alert before the next scheduled consultation with a suggested plan adjustment ready for review.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.minimalistHeaderSection}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Staff Dashboards & AI Integration</h2>
              <p className={styles.sectionSubtitle}>
                Select a department and role below to preview their integrated workspace interface and assigned AI assistant.
              </p>
            </div>
            <div className={styles.categoryNav}>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setActiveRole(cat.roles[0]);
                  }}
                  className={`${styles.categoryNavButton} ${activeCategory === cat.id ? styles.categoryNavActive : ''}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
            <div className={styles.rolesNavRow}>
              {categories.find(c => c.id === activeCategory).roles.map((roleKey) => {
                const role = rolesData[roleKey];
                const isActive = activeRole === roleKey;
                return (
                  <button
                    key={roleKey}
                    onClick={() => setActiveRole(roleKey)}
                    className={`${styles.roleNavPill} ${isActive ? styles.roleNavPillActive : ''}`}
                  >
                    {role.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div key={activeRole} className={styles.minimalistCard}>
            <div className={styles.minimalistCardHeader}>
              <span className={styles.paneCategory}>{rolesData[activeRole].category}</span>
              <h3>{rolesData[activeRole].title} Workspace</h3>
            </div>
            <div className={styles.minimalistCardBody}>
              <div className={styles.minimalistGroup}>
                <h4>Dashboard Duties</h4>
                <p>{rolesData[activeRole].dashboard}</p>
              </div>
              <div className={styles.minimalistGroup}>
                <h4>AI Integration ({rolesData[activeRole].agentName})</h4>
                <p>{rolesData[activeRole].agentFuncs}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.altBg}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Patient Journey Inside Nutrition Tenant</h2>
            <p className={styles.sectionSubtitle}>
              How dietary consultations, AI coaching, wearable data, and long-term wellness monitoring work in sync at every stage.
            </p>
          </div>
          <div className={styles.timelineContainer}>
            <div className={styles.timelineLine}></div>
            {patientJourney.map((step, idx) => {
              const isEven = idx % 2 === 1;
              const isActive = activeJourneyStep === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveJourneyStep(idx)}
                  className={`${styles.timelineItem} ${isEven ? styles.timelineItemRight : styles.timelineItemLeft} ${isActive ? styles.timelineItemActive : ''}`}
                >
                  <div className={styles.timelineContent}>
                    <div className={styles.timelineCard}>
                      <span className={styles.stepNumberTag}>Step {idx + 1}</span>
                      <h3>{step.title.replace(/^\d+\.\s*/, '')}</h3>
                      <p>{step.detail}</p>
                    </div>
                  </div>
                  <div className={styles.timelineNodeContainer}>
                    <div className={`${styles.timelineNode} ${isActive ? styles.timelineNodeActive : ''}`}>
                      <span className={styles.nodeNumber}>{idx + 1}</span>
                    </div>
                  </div>
                  <div className={styles.timelineSpacer}></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeaderRow}>
            <div className={styles.sectionHeaderLeft}>
              <h2 className={styles.sectionTitle}>AI Orchestrator & Interactions</h2>
              <p className={styles.sectionSubtitle}>
                Six specialized AI agents coordinate across clinical planning, real-time patient coaching, wellness tracking, and franchise operations.
              </p>
            </div>
            <div className={styles.scrollControlsRow}>
              <div className={styles.scrollButtonGroup}>
                <button
                  onClick={() => handleAgentsScroll('left')}
                  className={`${styles.scrollNavBtn} ${!canScrollAgentsLeft ? styles.scrollDisabled : ''}`}
                  disabled={!canScrollAgentsLeft}
                  aria-label="Scroll left"
                >
                  ←
                </button>
                <button
                  onClick={() => handleAgentsScroll('right')}
                  className={`${styles.scrollNavBtn} ${!canScrollAgentsRight ? styles.scrollDisabled : ''}`}
                  disabled={!canScrollAgentsRight}
                  aria-label="Scroll right"
                >
                  →
                </button>
              </div>
            </div>
          </div>
          <div
            ref={agentsScrollRef}
            className={styles.agentsGrid}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
          >
            {aiAgentsList.map((agent, i) => (
              <Card key={i} className={styles.agentCard}>
                <div className={styles.agentCardHeader}>
                  <h4>{agent.name}</h4>
                </div>
                <p><strong>Primary Function:</strong> {agent.func}</p>
                <div className={styles.agentInteracts}>
                  <strong>Interacts With:</strong>
                  {agent.interacts.split(', ').map((ai, idx) => (
                    <span key={idx} className={styles.aiPill}>{ai}</span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.altBg}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Nutrition-Specific Features</h2>
            <p className={styles.sectionSubtitle}>Purpose-built tools for dietary clinics — combining clinical precision with real-time patient engagement.</p>
          </div>
          <div className={styles.gridThreeCol}>
            <Card className={styles.featureBlock}>
              <h3>AI Meal Planning & Lab Integration</h3>
              <ul>
                <li>Clinical AI generates personalized meal plans from lab results, allergies, goals, and preferences</li>
                <li>Blood markers, vitamin levels, and BMI integrated directly into dietary recommendations</li>
                <li>Nutritionist can manually adjust AI-generated plans with instant patient portal sync</li>
                <li>Nutrient deficiency flags and dietary risk alerts surfaced automatically</li>
              </ul>
            </Card>
            <Card className={styles.featureBlock}>
              <h3>Patient Coaching & Tracking</h3>
              <ul>
                <li>Virtual Coaching AI delivers 24/7 guidance — meal logging, reminders, and micro-adjustments</li>
                <li>Daily nutritional analysis dashboard: calories, macros, hydration, and supplement compliance</li>
                <li>Gamification: patients earn points for logging meals and hitting weekly goals</li>
                <li>Progress charts for weight, BMI trends, lab improvements, and adherence scores</li>
              </ul>
            </Card>
            <Card className={styles.featureBlock}>
              <h3>Wearables, Supplements & Virtual Sessions</h3>
              <ul>
                <li>Wellness AI syncs with Apple Health, Fitbit, Garmin, and major fitness platforms</li>
                <li>Supplement inventory management with AI-driven reorder predictions per location</li>
                <li>Virtual group nutrition workshops and cooking classes via integrated video sessions</li>
                <li>Cross-specialty referral pathways from ENT, ophthalmology, and dermatology tenants</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Key Differentiators</h2>
            <p className={styles.sectionSubtitle}>Why nutrition clinics choose the Hypoocrates AI-first model.</p>
          </div>
          <div className={styles.differentiatorsGrid}>
            {differentiators.map((diff, i) => (
              <Card key={i} className={styles.diffCard}>
                <span className={styles.checkIcon}>✓</span>
                <div>
                  <h4>{diff.title}</h4>
                  <p>{diff.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
