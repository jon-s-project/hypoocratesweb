"use client";

import { useState, useRef, useEffect } from 'react';
import styles from './page.module.css';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import AnimateIn from '@/components/ui/AnimateIn';

export default function PhysiotherapySolutionPage() {
  const [activeCategory, setActiveCategory] = useState('clinical');
  const [activeRole, setActiveRole] = useState('physiotherapist');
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
    { id: 'clinical', name: 'Clinical & Rehab', roles: ['physiotherapist', 'assistant'] },
    { id: 'frontoffice', name: 'Front Desk & Billing', roles: ['receptionist'] },
    { id: 'management', name: 'Management & Ops', roles: ['manager', 'itadmin'] }
  ];

  const parentSaaSClinics = [
    { name: 'Dental', active: false },
    { name: 'Dermatology', active: false },
    { name: 'ENT', active: false },
    { name: 'Nutrition', active: false },
    { name: 'Physiotherapy', active: true }
  ];

  const rolesData = {
    manager: {
      title: 'Clinic Manager / Admin',
      category: 'Management & Admin',
      dashboard: 'Multi-location overview for all physiotherapy branches, staff schedules and productivity metrics, revenue and billing summaries, appointment occupancy rates, patient satisfaction scores, therapy room and equipment availability, and Operations AI forecast panels.',
      agentName: 'Operations AI',
      agentFuncs: 'Predicts high-demand therapy periods and recommends staffing adjustments, forecasts revenue and flags potential cancellation spikes, compares branch performance on patient retention and session completion rates, identifies underperforming locations, and monitors equipment usage patterns to preempt downtime.'
    },
    physiotherapist: {
      title: 'Physiotherapist',
      category: 'Clinical Staff',
      dashboard: 'Individual patient profiles with full injury and treatment history, session notes editor with progress tracking, personalized exercise plan builder with video attachment, range-of-motion and pain-level trend charts, therapy schedule, and Clinical AI suggestion panel.',
      agentName: 'Clinical AI',
      agentFuncs: 'Suggests personalized exercise programs based on patient injury type, recovery stage, and progress data, detects elevated injury risk or recovery regression and alerts the therapist, recommends therapy plan adjustments when adherence patterns or outcome metrics deviate from expected benchmarks, and auto-drafts session notes from input data.'
    },
    assistant: {
      title: 'Assistant / Rehab Technician',
      category: 'Clinical Support',
      dashboard: 'Therapy room availability and scheduling panel, equipment readiness and usage tracker, patient check-in and prep status, session flow monitor, and maintenance alert log.',
      agentName: 'Assistant AI',
      agentFuncs: 'Manages therapy room preparation and equipment assignment per session, tracks consumable and equipment usage to flag maintenance needs, monitors session flow and alerts if rooms or equipment become unavailable, predicts high-usage equipment demand based on the daily schedule, and triggers automated maintenance escalations for at-risk devices.'
    },
    receptionist: {
      title: 'Receptionist / Front Desk',
      category: 'Front Office',
      dashboard: 'Appointment booking and rescheduling calendar, patient check-in and check-out queue, billing and insurance claims overview, cancellation and no-show log, and automated reminder status tracker.',
      agentName: 'Scheduler AI',
      agentFuncs: 'Auto-suggests optimal appointment slots based on therapist availability, patient history, and clinical priority, proactively handles cancellations by offering slots to waitlisted patients, sends automated reminders via SMS and email, validates insurance coverage at intake, and flags repeated no-shows or billing issues to the clinic manager.'
    },
    itadmin: {
      title: 'IT Admin / SysAdmin',
      category: 'Operations & IT',
      dashboard: 'System health metrics, encrypted patient data storage status, user access control logs, HIPAA compliance audit trail, wearable and health device integration monitoring, and backup schedules.',
      agentName: 'IT AI',
      agentFuncs: 'Monitors wearable and movement-tracking device integrations for data pipeline integrity, detects security anomalies and unauthorized access attempts, ensures HIPAA and GDPR compliance for all patient rehabilitation records and session data, and auto-resolves minor system performance issues before they disrupt clinic operations.'
    }
  };

  const patientJourney = [
    {
      title: '1. Registration & Health Assessment',
      detail: 'Patient registers via web or app and completes a detailed intake form — personal information, injury history, pain levels, mobility limitations, previous treatments, and insurance details. Clinical AI pre-analyzes the submission and flags injury risk factors or conditions requiring specialist review before the first session.'
    },
    {
      title: '2. Appointment Booking',
      detail: 'Patient books online via the clinic website or app. Scheduler AI suggests optimal appointment slots based on physiotherapist availability, clinical priority, and predicted session load. Automated booking confirmations, intake reminders, and pre-session questionnaires are sent immediately.'
    },
    {
      title: '3. Therapy Session',
      detail: 'Physiotherapist reviews patient history, prior session notes, and Clinical AI suggestions before the session begins. Exercise plans are recorded and updated digitally with progress notes. AI tracks range-of-motion data, pain level trends, and session outcomes — flagging adjustments if recovery diverges from the expected trajectory.'
    },
    {
      title: '4. Post-Session & Home Exercise',
      detail: 'Patient receives a personalized home exercise plan with video instructions and step-by-step guides via the patient portal. Patient AI monitors daily exercise adherence and sends motivational reminders. Compliance and pain feedback are captured and surfaced on the physiotherapist dashboard before the next session.'
    },
    {
      title: '5. Billing & Insurance',
      detail: 'Billing is processed automatically per session or package. Finance and insurance claims are handled through the integrated billing module. Scheduler AI flags pending payments and triggers automated payment reminders, while insurance pre-authorizations are tracked and escalated if approval is delayed.'
    },
    {
      title: '6. Progress Review & Discharge Planning',
      detail: 'Clinical AI generates longitudinal recovery progress reports comparing pain levels, mobility improvements, and adherence rates. Physiotherapist reviews outcomes and adjusts therapy duration or discharge timing. Long-term maintenance exercise plans are issued to the patient portal, with automated follow-up check-in reminders at 30, 60, and 90 days post-discharge.'
    }
  ];

  const aiAgentsList = [
    { name: 'Clinical AI', func: 'Suggests personalized exercise programs, detects injury risk or recovery regression, recommends plan adjustments, and auto-drafts session notes based on recorded progress.', interacts: 'Patient AI, Operations AI, Scheduler AI' },
    { name: 'Patient AI', func: 'Delivers home exercise plans with video guides, sends daily adherence reminders, monitors compliance and pain feedback, and flags low engagement to the physiotherapist dashboard.', interacts: 'Clinical AI, Scheduler AI' },
    { name: 'Scheduler AI', func: 'Auto-suggests appointment slots by therapist availability and patient priority, manages cancellations and waitlists, sends reminders, and validates insurance at intake.', interacts: 'Operations AI, Clinical AI' },
    { name: 'Assistant AI', func: 'Manages therapy room prep and equipment assignment, tracks usage and maintenance needs, monitors session flow, and triggers maintenance escalations for at-risk devices.', interacts: 'Operations AI, Clinical AI' },
    { name: 'Operations AI', func: 'Forecasts high-demand therapy periods, optimizes multi-location staffing, compares branch performance, and monitors equipment usage patterns franchise-wide.', interacts: 'All staff dashboards' },
    { name: 'Equipment AI', func: 'Tracks therapy equipment usage cycles, predicts maintenance needs, flags high-demand devices before session conflicts arise, and recommends replacement timelines.', interacts: 'Assistant AI, Operations AI' },
    { name: 'IT AI', func: 'Monitors wearable and movement-tracking integrations, detects security anomalies, ensures HIPAA compliance, and maintains data pipeline integrity for all patient rehab records.', interacts: 'All staff dashboards' }
  ];

  const differentiators = [
    { title: 'AI-Driven Therapy Optimization', desc: 'Clinical AI continuously monitors recovery trajectories and automatically recommends exercise plan adjustments when patient progress deviates — enabling proactive intervention before regression sets in.' },
    { title: 'Home Exercise Adherence Monitoring', desc: 'Patient AI delivers video-guided home exercise programs and tracks daily compliance, sending flagged adherence reports to the physiotherapist before each follow-up session.' },
    { title: 'Therapy Room & Equipment Intelligence', desc: 'Assistant AI tracks therapy room availability and equipment usage in real time, while Equipment AI predicts maintenance needs before breakdowns disrupt session schedules.' },
    { title: 'Multi-Location Recovery Analytics', desc: 'Operations AI compares patient retention, session completion rates, and recovery outcomes across all branches — identifying best practices and coaching underperforming locations.' }
  ];

  const physioAgentBadges = ['Clinical AI', 'Patient AI', 'Scheduler AI', 'Assistant AI', 'Operations AI', 'Equipment AI', 'IT AI'];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBg}></div>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <h1 className={styles.title}>Physiotherapy Clinic Tenant</h1>
            <p className={styles.subtitle}>
              An AI-first, multi-location physiotherapy and rehabilitation solution — managing therapy sessions, personalized exercise programs, equipment tracking, and long-term recovery monitoring as an isolated sub-tenant under the Hypoocrates SaaS.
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
              Hypoocrates hosts specialized clinic tenants under one shared framework. The Physiotherapy Tenant operates in full data isolation while leveraging shared authentication, compliance infrastructure, and cross-specialty referral pathways — receiving patients from ENT, nutrition, and orthopaedic clinics.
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
              <h3>Physiotherapy Sub-Tenant</h3>
              <ul className={styles.featureList}>
                <li><strong>Isolated Data Scopes:</strong> Separate patient rehab records, session notes, exercise plans, equipment logs, and billing per location.</li>
                <li><strong>Multi-Location Support:</strong> Franchise branches with unified admin override, comparative KPIs, and clinic-specific branding (logo, colors, messaging).</li>
                <li><strong>Cross-Specialty Referrals:</strong> Physiotherapy receives referrals from ENT, nutrition, dental, and dermatology tenants — and refers patients to nutrition for diet-aided recovery.</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.altBg}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Multi-Level Architecture</h2>
            <p className={styles.sectionSubtitle}>How physiotherapy clinics, branches, and AI agents are layered within the platform.</p>
          </div>
          <div className={styles.showcaseArchitecture}>

            <div className={styles.archTier}>
              <div className={styles.tierTitleBadge}>Tier 1: Unified Franchise Management</div>
              <div className={styles.archGrid}>
                <div className={styles.archShowcaseCard}>
                  <h4>Admin Control Portal</h4>
                  <p>Single login admin override to manage staff access, service menus, therapy room configurations, and consolidated performance metrics across all physiotherapy locations.</p>
                </div>
                <div className={styles.archShowcaseCard}>
                  <h4>Consolidated Analytics</h4>
                  <p>Aggregates session revenue, patient retention rates, therapy completion metrics, equipment usage, staff productivity, and patient satisfaction scores franchise-wide.</p>
                </div>
                <div className={styles.archShowcaseCard}>
                  <h4>Operations AI</h4>
                  <p>Franchise-wide predictive engine that forecasts patient demand, optimizes cross-branch therapist scheduling, monitors equipment health, and highlights recovery outcome trends by location.</p>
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
                      <p>Separate patient rehab records, session notes, exercise plans, equipment logs, and billing — zero data bleed across locations.</p>
                    </div>
                    <div className={styles.branchSubCard}>
                      <h5>Automated branch website</h5>
                      <p>Public portal with AI booking chatbot, physiotherapist profiles, therapy service menu, and online intake forms.</p>
                    </div>
                  </div>
                  <div className={styles.archSubRowLine}></div>
                  <div className={styles.branchStaffRow}>
                    <span>Physiotherapist Terminal</span>
                    <span>Assistant Terminal</span>
                    <span>Receptionist Terminal</span>
                    <span>Patient App Portal</span>
                  </div>
                </div>
                <div className={`${styles.archShowcaseCard} ${styles.branchActiveBorder}`}>
                  <span className={styles.activePillTag}>Location 2 (Branch B)</span>
                  <div className={styles.branchSubGrid}>
                    <div className={styles.branchSubCard}>
                      <h5>Isolated SQL database</h5>
                      <p>HIPAA-compliant storage for all rehabilitation records, session data, exercise logs, and insurance claims with full audit trail.</p>
                    </div>
                    <div className={styles.branchSubCard}>
                      <h5>Automated branch website</h5>
                      <p>Synced therapy calendar, equipment and room availability, online package booking, and patient home exercise portal.</p>
                    </div>
                  </div>
                  <div className={styles.archSubRowLine}></div>
                  <div className={styles.branchStaffRow}>
                    <span>Physiotherapist Terminal</span>
                    <span>Rehab Tech Terminal</span>
                    <span>Receptionist Terminal</span>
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
                {physioAgentBadges.map((agent, i) => (
                  <div key={i} className={styles.agentShowcaseBadge}>
                    <span>{agent}</span>
                  </div>
                ))}
              </div>
              <p className={styles.archFlowDescription}>
                AI Agents communicate via the Orchestrator in real-time — e.g. Patient AI detects three consecutive days of low exercise compliance, Clinical AI flags a recovery risk, the physiotherapist receives an alert with a suggested plan adjustment, and Scheduler AI proactively books an earlier follow-up session.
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
            <h2 className={styles.sectionTitle}>Patient Journey Inside Physiotherapy Tenant</h2>
            <p className={styles.sectionSubtitle}>
              How therapy sessions, home exercise programs, equipment coordination, and long-term recovery monitoring work in sync at every stage.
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
                Seven specialized AI agents coordinate across clinical planning, patient adherence monitoring, equipment management, and franchise operations.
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
            <h2 className={styles.sectionTitle}>Physiotherapy-Specific Features</h2>
            <p className={styles.sectionSubtitle}>Purpose-built tools for rehabilitation clinics — combining clinical precision with patient engagement and equipment intelligence.</p>
          </div>
          <div className={styles.gridThreeCol}>
            <Card className={styles.featureBlock}>
              <h3>AI-Driven Therapy Planning</h3>
              <ul>
                <li>Clinical AI suggests exercise programs tailored to injury type, recovery stage, and patient progress</li>
                <li>Range-of-motion and pain-level trend tracking with visual progress charts per patient</li>
                <li>Automatic plan adjustment recommendations when recovery deviates from benchmarks</li>
                <li>Auto-drafted session notes from progress data to reduce therapist documentation time</li>
              </ul>
            </Card>
            <Card className={styles.featureBlock}>
              <h3>Home Exercise & Patient Adherence</h3>
              <ul>
                <li>Personalized home exercise plans delivered via patient app with video and step-by-step guides</li>
                <li>Patient AI tracks daily compliance and sends motivational reminders to maintain engagement</li>
                <li>Pain and mobility feedback captured between sessions and surfaced on the therapist dashboard</li>
                <li>Post-discharge follow-up plans with automated 30, 60, and 90-day check-in reminders</li>
              </ul>
            </Card>
            <Card className={styles.featureBlock}>
              <h3>Equipment & Room Management</h3>
              <ul>
                <li>Therapy room availability scheduling synced with therapist calendars in real time</li>
                <li>Equipment usage tracking across all rooms with maintenance alert logging</li>
                <li>Equipment AI predicts maintenance needs and replacement cycles before breakdowns occur</li>
                <li>High-demand equipment prioritization based on session schedule forecasts</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Key Differentiators</h2>
            <p className={styles.sectionSubtitle}>Why physiotherapy clinics choose the Hypoocrates AI-first model.</p>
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
