"use client";

import { useState, useRef, useEffect } from 'react';
import styles from './page.module.css';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import AnimateIn from '@/components/ui/AnimateIn';

export default function EyeCenterSolutionPage() {
  const [activeCategory, setActiveCategory] = useState('clinical');
  const [activeRole, setActiveRole] = useState('ophthalmologist');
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
    { id: 'clinical', name: 'Clinical & Surgical', roles: ['ophthalmologist', 'optometrist', 'nurse', 'labtech'] },
    { id: 'frontoffice', name: 'Front Desk & Optical', roles: ['receptionist', 'optician'] },
    { id: 'management', name: 'Management & Ops', roles: ['manager', 'itadmin'] }
  ];

  const parentSaaSClinics = [
    { name: 'Dental', active: false },
    { name: 'Dermatology', active: false },
    { name: 'ENT', active: false },
    { name: 'Eye Center', active: true },
    { name: 'Physiotherapy', active: false }
  ];

  const rolesData = {
    manager: {
      title: 'Clinic Manager / Admin',
      category: 'Management & Admin',
      dashboard: 'Multi-location overview of all eye center branches, staff schedules and performance KPIs, revenue and billing summaries, equipment inventory (OCT machines, slit lamps, fundus cameras), and operations alerts for delays, overbooked slots, or maintenance due.',
      agentName: 'Operations AI',
      agentFuncs: 'Predicts high-demand days and suggests optimal staff allocation, forecasts revenue trends based on procedure history, alerts for upcoming equipment maintenance or OCT machine replacement cycles, identifies underperforming branches, and recommends resource reallocation across locations.'
    },
    ophthalmologist: {
      title: 'Ophthalmologist / Eye Doctor',
      category: 'Clinical Staff',
      dashboard: 'Daily patient list with symptoms, history, and prior scans, diagnostic imaging viewer (retina scans, corneal topography, OCT results), surgery planning dashboard with pre-op checklists, instruments, and team schedule, and treatment plan creator for medication, surgery, or vision therapy.',
      agentName: 'Clinical AI',
      agentFuncs: 'Analyzes retinal images and OCT scans to detect early signs of glaucoma, macular degeneration, cataracts, and diabetic retinopathy, suggests treatment plans with AI-predicted outcomes and recovery timelines, recommends follow-up urgency and frequency, and flags urgent cases requiring immediate intervention.'
    },
    optometrist: {
      title: 'Optometrist',
      category: 'Clinical Staff',
      dashboard: 'Visual acuity exam scheduling, refraction test records, lens prescription management, longitudinal eye health tracking, and history of glasses and contact lens usage per patient.',
      agentName: 'Assistant AI',
      agentFuncs: 'Suggests lens types based on prescription, patient lifestyle, age, and preferences, identifies vision anomalies during routine exams and flags them for ophthalmologist review, predicts future vision changes based on historical refraction trends, and recommends specialist referral when required.'
    },
    nurse: {
      title: 'Surgery Assistant / Nurse',
      category: 'Clinical Support',
      dashboard: 'Surgery preparation checklists with instrument tracking, real-time surgery status monitoring, patient vitals display, post-operative care notes, and recovery tracking per patient.',
      agentName: 'Surgical AI',
      agentFuncs: 'Alerts on missing or un-sterilized instruments before surgery begins, monitors vital sign trends intraoperatively for early anomaly detection, suggests post-op care reminders and medication schedules, predicts post-operative complications based on patient risk profile, and tracks recovery deviation from expected benchmarks.'
    },
    labtech: {
      title: 'Lab Technician',
      category: 'Clinical Support',
      dashboard: 'Lab test queue (tear fluid analysis, corneal scans, blood work), result upload and linking to patient records, pending vs. completed test tracker, and critical result log.',
      agentName: 'Lab AI',
      agentFuncs: 'Auto-analyzes uploaded test results for tear fluid abnormalities, corneal irregularities, and blood markers, flags urgent cases and pushes real-time alerts to the ophthalmologist dashboard, recommends follow-on tests when initial results are inconclusive, and tracks lab turnaround performance.'
    },
    receptionist: {
      title: 'Receptionist / Front Desk',
      category: 'Front Office',
      dashboard: 'Appointment calendar with doctor and procedure filters, patient check-in and check-out queue, billing overview and insurance claims tracker, cancellation log, and wait time monitor.',
      agentName: 'Reception AI',
      agentFuncs: 'Auto-suggests optimal appointment slots based on doctor availability and predicted patient load, predicts no-shows using historical attendance patterns and triggers proactive rescheduling, sends automated reminders via SMS and email, and optimizes overall patient flow to minimize waiting room bottlenecks.'
    },
    optician: {
      title: 'Optician / Glasses Specialist',
      category: 'Front Office',
      dashboard: 'Lens order queue and prescription fulfillment status, frame and lens inventory management, patient fitting notes and style preferences, and order delivery tracking.',
      agentName: 'Optician AI',
      agentFuncs: 'Suggests optimal frame-lens combinations based on prescription power, patient face profile, lifestyle needs, and style trends, predicts inventory reorder needs based on historical dispensing patterns, alerts when popular frames or lens types are running low, and tracks patient satisfaction with previous dispensing choices.'
    },
    itadmin: {
      title: 'IT Admin / SysAdmin',
      category: 'Operations & IT',
      dashboard: 'System health metrics, encrypted storage status for imaging data, user access control logs, HIPAA compliance audit, diagnostic device integration monitoring (OCT, fundus camera, slit lamp), and backup schedules.',
      agentName: 'IT AI',
      agentFuncs: 'Monitors connectivity and data feed integrity from all diagnostic imaging devices, detects security anomalies and suspicious access patterns, ensures HIPAA and GDPR compliance for sensitive imaging data storage, predicts device connectivity failures before they impact clinic operations, and auto-resolves minor system performance issues.'
    }
  };

  const patientJourney = [
    {
      title: '1. Appointment Booking & Pre-Check',
      detail: 'Patient books via website or app. Reception AI recommends optimal slots based on doctor availability and predicted patient load. A pre-check questionnaire captures current symptoms, vision history, existing glasses or contact lens prescription, and insurance details — pre-populating the patient record automatically.'
    },
    {
      title: '2. Check-In & Initial Assessment',
      detail: 'Receptionist confirms identity, insurance, and updates medical history. The patient enters the waiting queue; Reception AI predicts wait times and alerts staff of delays. Optometrist performs visual acuity and refraction tests, with Assistant AI surfacing early anomaly flags and recommending further diagnostics in real time.'
    },
    {
      title: '3. Diagnostic Imaging & Lab Tests',
      detail: 'Patient undergoes OCT scans, retinal imaging, corneal topography, and tear fluid analysis. Clinical AI processes imaging results in real time, detecting early signs of glaucoma, cataracts, macular degeneration, and diabetic retinopathy. Abnormal findings are flagged instantly and routed to the ophthalmologist dashboard with a pre-reviewed AI report.'
    },
    {
      title: '4. Treatment Planning',
      detail: 'Ophthalmologist reviews Clinical AI suggestions alongside imaging results and creates a treatment plan — medication, vision therapy, corrective lenses, or surgical referral. AI generates predicted outcomes and recovery timelines for each option. The approved plan is logged in the patient record and shared directly to their patient portal.'
    },
    {
      title: '5. Surgery & Post-Op Monitoring',
      detail: 'If surgery is required, the nurse dashboard activates the pre-op checklist. Surgical AI tracks instrument readiness, monitors intraoperative vitals, and flags potential complications. Post-operatively, recovery progress is tracked against expected benchmarks, and the system alerts the ophthalmologist if recovery deviates from the expected path.'
    },
    {
      title: '6. Follow-Up, Lens & Long-Term Monitoring',
      detail: 'Reception AI automatically schedules check-up appointments and lens replacement reminders based on prescription and disease progression data. Clinical AI tracks long-term vision trends, predicts disease progression risk (e.g., glaucoma worsening), and proactively notifies both the patient portal and the ophthalmologist dashboard.'
    }
  ];

  const aiAgentsList = [
    { name: 'Clinical AI', func: 'Analyzes OCT and retinal scans for glaucoma, cataracts, macular degeneration, and diabetic retinopathy, and suggests treatment plans.', interacts: 'Lab AI, Surgical AI, Reception AI' },
    { name: 'Assistant AI', func: 'Evaluates visual acuity and refraction data, suggests lens types, predicts vision changes, and flags anomalies for specialist review.', interacts: 'Clinical AI, Optician AI' },
    { name: 'Surgical AI', func: 'Tracks instrument readiness, monitors intraoperative vitals, predicts post-op complications, and automates recovery deviation alerts.', interacts: 'Clinical AI, Assistant AI' },
    { name: 'Lab AI', func: 'Auto-analyzes tear fluid, corneal scans, and blood markers, flags urgent results, and recommends follow-on tests.', interacts: 'Clinical AI, Reception AI' },
    { name: 'Reception AI', func: 'Optimizes appointment scheduling, predicts no-shows, sends automated reminders, and manages patient flow to reduce wait times.', interacts: 'Operations AI, Clinical AI' },
    { name: 'Optician AI', func: 'Suggests frame-lens combinations by prescription and style, predicts inventory needs, and tracks patient dispensing satisfaction.', interacts: 'Assistant AI, Operations AI' },
    { name: 'Operations AI', func: 'Forecasts patient volume per location, optimizes multi-branch staffing, and alerts on equipment maintenance cycles.', interacts: 'All staff dashboards' },
    { name: 'IT AI', func: 'Monitors diagnostic device integrations (OCT, fundus cameras, slit lamps), detects security anomalies, and ensures HIPAA compliance.', interacts: 'All staff dashboards' }
  ];

  const differentiators = [
    { title: 'Real-Time Ophthalmic AI Imaging', desc: 'Clinical AI analyzes OCT scans, retinal images, and corneal topography on upload — surfacing disease flags to the ophthalmologist before the consultation even begins.' },
    { title: 'Full Optical Dispensing Workflow', desc: 'From lens prescription to frame selection to order fulfillment — Optician AI suggests combinations, tracks inventory, and ensures seamless prescription fulfillment in one unified platform.' },
    { title: 'Predictive Disease Progression', desc: 'Clinical AI tracks longitudinal vision data to predict the progression risk of glaucoma, diabetic retinopathy, and macular degeneration — enabling early intervention before conditions worsen.' },
    { title: 'Equipment & Maintenance Intelligence', desc: 'Operations AI tracks OCT machine, slit lamp, and fundus camera usage cycles — predicting service needs and preventing unexpected equipment downtime during clinical hours.' }
  ];

  const eyeAgentBadges = ['Clinical AI', 'Assistant AI', 'Surgical AI', 'Lab AI', 'Reception AI', 'Optician AI', 'Operations AI', 'IT AI'];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBg}></div>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <div className={styles.heroBadge}>Eye Center Tenant</div>
            <h1 className={styles.title}>Eye Center Clinic Tenant</h1>
            <p className={styles.subtitle}>
              An AI-first, multi-location ophthalmology and optometry solution — managing diagnostics, surgical coordination, optical dispensing, and long-term vision monitoring as an isolated sub-tenant under the Hypoocrates SaaS.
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
              Hypoocrates hosts specialized clinic tenants under one shared framework. The Eye Center Tenant operates in full data isolation while leveraging shared authentication, compliance, and cross-specialty patient referral infrastructure.
            </p>
          </div>
          <div className={styles.saasGrid}>
            <Card className={styles.saasCard}>
              <h3>Parent SaaS Platform</h3>
              <p>Provides global infrastructure: authentication, HIPAA/GDPR compliance, billing, and a unified patient profile accessible across all connected specialties with per-tenant access control.</p>
              <div className={styles.specialtiesList}>
                {parentSaaSClinics.map((spec, i) => (
                  <span key={i} className={`${styles.pill} ${spec.active ? styles.activePill : ''}`}>
                    {spec.name}{spec.active ? ' (Active Tenant)' : ''}
                  </span>
                ))}
              </div>
            </Card>
            <Card className={styles.saasCard}>
              <h3>Eye Center Sub-Tenant</h3>
              <ul className={styles.featureList}>
                <li><strong>Isolated Data Scopes:</strong> Separate imaging records, audiometric data, prescriptions, surgical logs, and billing per location.</li>
                <li><strong>Multi-Location Support:</strong> Franchise branches with unified admin override, KPI comparison, and cross-location analytics.</li>
                <li><strong>Cross-Specialty Referrals:</strong> Optometrist can refer to ophthalmologist, or to nutrition and physiotherapy clinics for vision-related systemic conditions.</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.altBg}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Multi-Level Architecture</h2>
            <p className={styles.sectionSubtitle}>How eye center clinics, branches, and AI agents are layered within the platform.</p>
          </div>
          <div className={styles.showcaseArchitecture}>

            <div className={styles.archTier}>
              <div className={styles.tierTitleBadge}>Tier 1: Unified Franchise Management</div>
              <div className={styles.archGrid}>
                <div className={styles.archShowcaseCard}>
                  <h4>Admin Control Portal</h4>
                  <p>Single login admin override to manage staff access, service menus, equipment inventory, and consolidated performance metrics across all eye center locations.</p>
                </div>
                <div className={styles.archShowcaseCard}>
                  <h4>Consolidated Analytics</h4>
                  <p>Aggregates revenue, procedure volumes (surgery, optometry, optical dispensing), active appointments, equipment usage, and patient satisfaction scores franchise-wide.</p>
                </div>
                <div className={styles.archShowcaseCard}>
                  <h4>Operations AI</h4>
                  <p>Franchise-wide predictive engine that forecasts patient demand, optimizes cross-branch staffing, monitors imaging device health, and recommends equipment service cycles.</p>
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
                      <p>Separate OCT scans, retinal images, prescriptions, surgical records, and optical orders — zero data bleed across locations.</p>
                    </div>
                    <div className={styles.branchSubCard}>
                      <h5>Automated branch website</h5>
                      <p>Public portal with AI booking chatbot, ophthalmologist profiles, optometry services, and online symptom intake forms.</p>
                    </div>
                  </div>
                  <div className={styles.archSubRowLine}></div>
                  <div className={styles.branchStaffRow}>
                    <span>Ophthalmologist Terminal</span>
                    <span>Optometrist Terminal</span>
                    <span>Receptionist Terminal</span>
                    <span>Optician Terminal</span>
                  </div>
                </div>
                <div className={`${styles.archShowcaseCard} ${styles.branchActiveBorder}`}>
                  <span className={styles.activePillTag}>Location 2 (Branch B)</span>
                  <div className={styles.branchSubGrid}>
                    <div className={styles.branchSubCard}>
                      <h5>Isolated SQL database</h5>
                      <p>HIPAA-compliant encrypted storage for all imaging data, prescriptions, and surgical outcomes with full audit trail.</p>
                    </div>
                    <div className={styles.branchSubCard}>
                      <h5>Automated branch website</h5>
                      <p>Synced calendar, surgical and optometry services, optical shop inventory portal, and online patient check-in.</p>
                    </div>
                  </div>
                  <div className={styles.archSubRowLine}></div>
                  <div className={styles.branchStaffRow}>
                    <span>Ophthalmologist Terminal</span>
                    <span>Lab Tech Terminal</span>
                    <span>Surgery Nurse Terminal</span>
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
                {eyeAgentBadges.map((agent, i) => (
                  <div key={i} className={styles.agentShowcaseBadge}>
                    <span>{agent}</span>
                  </div>
                ))}
              </div>
              <p className={styles.archFlowDescription}>
                AI Agents are deployed locally inside each branch and communicate through the AI Orchestrator in real-time — e.g. Lab AI detects a tear fluid anomaly, Clinical AI flags potential dry eye disease, Reception AI schedules an urgent follow-up, and the patient portal delivers immediate educational content about the condition.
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
            <h2 className={styles.sectionTitle}>Patient Journey Inside Eye Center Tenant</h2>
            <p className={styles.sectionSubtitle}>
              How ophthalmic diagnostics, optical dispensing, surgical coordination, and long-term vision monitoring work in sync at every stage.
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
                Eight specialized AI agents collaborate across ophthalmology, optometry, surgery, dispensing, and operations — all in real-time.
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
            <h2 className={styles.sectionTitle}>Eye Center–Specific Features</h2>
            <p className={styles.sectionSubtitle}>Purpose-built tools for ophthalmology and optometry — far beyond generic clinic management software.</p>
          </div>
          <div className={styles.gridThreeCol}>
            <Card className={styles.featureBlock}>
              <h3>Ophthalmic Diagnostic Imaging</h3>
              <ul>
                <li>OCT scan, retinal imaging, and corneal topography stored and AI-analyzed on upload</li>
                <li>Real-time disease detection: glaucoma, cataracts, macular degeneration, diabetic retinopathy</li>
                <li>Tear fluid and blood marker lab results with AI anomaly flagging</li>
                <li>Longitudinal imaging comparison to track disease progression over time</li>
              </ul>
            </Card>
            <Card className={styles.featureBlock}>
              <h3>Surgical Planning & Recovery</h3>
              <ul>
                <li>Surgical AI tracks pre-op instrument readiness and patient preparation status</li>
                <li>Intraoperative vital sign monitoring with anomaly alerts</li>
                <li>Post-op recovery benchmarking and deviation alerts for the ophthalmologist</li>
                <li>Risk assessment generation and complication prediction per patient profile</li>
              </ul>
            </Card>
            <Card className={styles.featureBlock}>
              <h3>Optical Dispensing & Vision Tracking</h3>
              <ul>
                <li>Optician AI suggests frame-lens combinations by prescription, lifestyle, and style</li>
                <li>Lens order management with automated fulfillment and delivery tracking</li>
                <li>Long-term visual acuity trend analysis per patient with change alerts</li>
                <li>Prescription expiry reminders and AI-driven lens replacement scheduling</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Key Differentiators</h2>
            <p className={styles.sectionSubtitle}>Why eye centers choose the Hypoocrates AI-first model.</p>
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
