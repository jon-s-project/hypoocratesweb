"use client";

import { useState, useRef, useEffect } from 'react';
import styles from './page.module.css';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import AnimateIn from '@/components/ui/AnimateIn';

export default function PlasticSurgerySolutionPage() {
  const [activeCategory, setActiveCategory] = useState('clinical');
  const [activeRole, setActiveRole] = useState('surgeon');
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
    { id: 'clinical', name: 'Clinical & Surgical', roles: ['surgeon', 'anesthesiologist', 'nurse', 'recovery'] },
    { id: 'frontoffice', name: 'Patient Relations & Marketing', roles: ['coordinator', 'marketing', 'vip'] },
    { id: 'management', name: 'Management & Ops', roles: ['manager', 'itadmin'] }
  ];

  const parentSaaSClinics = [
    { name: 'Dental', active: false },
    { name: 'Dermatology', active: false },
    { name: 'Plastic Surgery', active: true },
    { name: 'ENT', active: false },
    { name: 'Nutrition', active: false },
    { name: 'Physiotherapy', active: false },
    { name: 'Eye Center', active: false }
  ];

  const rolesData = {
    manager: {
      title: 'Clinic Manager / Admin',
      category: 'Management & Admin',
      dashboard: 'Multi-clinic revenue and procedure volume overview, OR utilization per location, staff allocation and performance metrics, patient satisfaction scores, compliance alerts (medical and legal), marketing campaign ROI, and lead conversion dashboards.',
      agentName: 'Operations AI',
      agentFuncs: 'Predicts peak procedure periods and optimizes multi-location staffing, forecasts revenue and flags underperforming clinics, suggests targeted marketing campaigns per region and procedure type, monitors compliance and patient safety KPIs across all branches, and recommends resource allocation and expansion strategies.'
    },
    surgeon: {
      title: 'Plastic Surgeon',
      category: 'Clinical Staff',
      dashboard: 'Daily patient list with pre-op and post-op files, procedure schedule with OR slot assignment, before/after imaging comparison viewer, consent form status, AI risk assessment reports, complication monitoring alerts, and multi-location patient history access.',
      agentName: 'Clinical AI',
      agentFuncs: 'Suggests optimal procedures with AI-calculated risk scoring per patient profile, generates predicted aesthetic outcome simulations using imaging data, auto-drafts post-op recovery plans on procedure completion, highlights urgent cases requiring immediate review, flags contraindications from medical history, and monitors cross-clinic patient history for consistency.'
    },
    anesthesiologist: {
      title: 'Anesthesiologist',
      category: 'Clinical Staff',
      dashboard: 'OR schedule with patient anesthesia history, pre-op vital signs review panel, contraindication flag log, real-time intraoperative vitals monitor, emergency alert dashboard, and post-anesthesia recovery tracking.',
      agentName: 'Anesthesia AI',
      agentFuncs: 'Recommends anesthesia type and dosage based on patient weight, history, and procedure complexity, alerts on contraindications or drug interaction risks before the patient enters the OR, tracks vital signs intraoperatively and raises immediate alerts for anomalies, simulates patient response to anesthesia based on historical data, and auto-documents anesthesia events for the post-op medical record.'
    },
    nurse: {
      title: 'Surgical Nurse / OR Assistant',
      category: 'Clinical Support',
      dashboard: 'OR preparation checklist per procedure, instrument and implant tracking panel, sterile equipment inventory with expiry alerts, procedure log, consumables stock levels, and pre-op room readiness status.',
      agentName: 'Assistant AI',
      agentFuncs: 'Automates OR preparation checklists tailored to procedure type, tracks all instruments and implants used per surgery and flags missing or expired items, optimizes OR turnaround prep time between procedures, sends staff notifications for restocking critical consumables, and alerts if implant batch numbers or sterility records are incomplete.'
    },
    coordinator: {
      title: 'Reception / Patient Coordinator',
      category: 'Patient Relations',
      dashboard: 'Appointment booking and rescheduling calendar, insurance and payment status tracker, pre-op and post-op reminder log, patient communication inbox, satisfaction scoring panel, and cancellation and no-show log.',
      agentName: 'Patient Engagement AI',
      agentFuncs: 'Suggests optimal appointment slots based on surgeon availability and patient priority, automates pre-op instruction reminders and post-op care notifications, predicts no-shows and triggers proactive rescheduling, scores patient satisfaction after each touchpoint, and surfaces upsell opportunities for complementary procedures or follow-up treatments.'
    },
    marketing: {
      title: 'Marketing / Aesthetic Consultant',
      category: 'Patient Relations',
      dashboard: 'Lead pipeline and conversion metrics, campaign performance dashboard, social media reach and engagement, procedure package performance, ROI analytics, and seasonal demand forecasts.',
      agentName: 'Marketing AI',
      agentFuncs: 'Segments leads by procedure interest, demographics, and engagement history, recommends personalized treatment packages for high-conversion prospects, predicts seasonal demand spikes for specific aesthetic procedures, optimizes ad spend allocation across channels, and suggests new procedure packages based on emerging trend data.'
    },
    vip: {
      title: 'VIP / Concierge Coordinator',
      category: 'Patient Relations',
      dashboard: 'High-value patient roster with full procedure and preference history, exclusive appointment management panel, personalized treatment bundle tracker, concierge communication log, and loyalty program status.',
      agentName: 'VIP AI',
      agentFuncs: 'Predicts individual VIP patient needs based on treatment history and seasonal preferences, suggests personalized treatment bundles and exclusive packages, automates concierge-level reminders and exclusive offer notifications, ensures VIP scheduling priority across all locations, and monitors satisfaction scores to detect service quality concerns before they escalate.'
    },
    recovery: {
      title: 'Recovery / Physiotherapy Specialist',
      category: 'Clinical Support',
      dashboard: 'Post-op recovery schedule per patient, physiotherapy plan with milestone tracking, healing progress notes, patient-uploaded photo log, communication panel, and complication early-warning alerts.',
      agentName: 'Recovery AI',
      agentFuncs: 'Monitors recovery progress from patient-uploaded photos and symptom inputs, detects early signs of complications such as abnormal swelling or delayed healing, recommends physiotherapy plan adjustments based on recovery pace, auto-schedules follow-up sessions when milestones are missed, and generates recovery timeline predictions for both patient communication and surgeon review.'
    },
    itadmin: {
      title: 'IT Admin / SysAdmin',
      category: 'Operations & IT',
      dashboard: 'System health metrics, encrypted imaging data storage status, user access control logs, HIPAA and legal compliance audit trail, consent document integrity monitoring, and backup schedules.',
      agentName: 'IT AI',
      agentFuncs: 'Monitors data pipeline integrity for all imaging, consent, and medical record systems, detects unauthorized access attempts and security anomalies, ensures HIPAA and GDPR compliance for sensitive surgical and aesthetic patient records, maintains digital consent and legal document audit chains, and auto-resolves minor performance issues before they impact OR scheduling.'
    }
  };

  const patientJourney = [
    {
      title: '1. Lead & Consultation',
      detail: 'Patient inquires online or via referral. Marketing AI pre-screens eligibility and routes the lead to the appropriate aesthetic consultant. Clinical AI generates a preliminary procedure recommendation. A consultation is scheduled where AI presents a 3D imaging simulation of predicted aesthetic outcomes before any commitment is made.'
    },
    {
      title: '2. Medical Evaluation',
      detail: 'Patient uploads medical history, lab results, and pre-op imaging. Pre-Op AI performs a comprehensive risk analysis — flagging contraindications, scoring complication probabilities, and assessing procedure suitability. The plastic surgeon reviews the AI risk assessment report and approves or adjusts the treatment plan accordingly.'
    },
    {
      title: '3. Procedure Scheduling',
      detail: 'Operations AI recommends optimal OR slots and staff assignments based on procedure complexity, surgeon availability, and anesthesiologist schedule. Patient receives automated pre-op instruction sequences, consent form collection reminders, and insurance or payment processing confirmation. Anesthesia AI begins pre-op analysis of patient vitals and history.'
    },
    {
      title: '4. Surgery Day',
      detail: 'The OR dashboard activates full real-time monitoring. Assistant AI confirms instrument and implant readiness. Anesthesia AI tracks vitals and raises immediate alerts for intraoperative anomalies. Surgery AI monitors procedure progression and flags deviations. All events — instruments, anesthesia dosage, duration, complications — are auto-logged to the patient medical record.'
    },
    {
      title: '5. Post-Op Recovery',
      detail: 'Patient uploads daily healing photos and symptom logs via the portal. Recovery AI evaluates progress against expected healing benchmarks, detects early complication signals, and alerts the recovery specialist. Physiotherapy plan is updated in real time based on recovery pace. Auto-scheduling triggers follow-up appointments when healing milestones are reached or missed.'
    },
    {
      title: '6. Long-Term Follow-Up & VIP Program',
      detail: 'Patient Engagement AI collects satisfaction scores and monitors long-term outcomes. Clinical AI predicts procedure lifespan and recommends maintenance timelines. VIP AI manages concierge scheduling, exclusive package offers, and personalized loyalty milestones for high-value patients — ensuring premium relationships are sustained beyond the procedure.'
    }
  ];

  const aiAgentsList = [
    { name: 'Clinical AI', func: 'Suggests procedures with risk scoring, simulates 3D aesthetic outcomes, flags contraindications, auto-drafts recovery plans, and monitors urgent cases across locations.', interacts: 'Anesthesia AI, Recovery AI, Patient Engagement AI' },
    { name: 'Anesthesia AI', func: 'Recommends anesthesia type and dosage, flags contraindications, tracks intraoperative vitals in real time, simulates patient response, and auto-documents all anesthesia events.', interacts: 'Clinical AI, Assistant AI' },
    { name: 'Pre-Op AI', func: 'Analyzes medical history, labs, and imaging to calculate risk scores, predict complications, and generate procedure suitability assessments before surgeon review.', interacts: 'Clinical AI, Anesthesia AI' },
    { name: 'Surgery AI', func: 'Monitors real-time OR status — instruments, implants, vitals, and procedure steps — raising immediate alerts for any deviations or potential complications.', interacts: 'Anesthesia AI, Assistant AI, Clinical AI' },
    { name: 'Recovery AI', func: 'Tracks post-op healing from patient-uploaded photos and symptom logs, detects early complication signals, adjusts physiotherapy plans, and auto-schedules follow-ups.', interacts: 'Clinical AI, Patient Engagement AI' },
    { name: 'Marketing AI', func: 'Segments leads, recommends personalized treatment packages, predicts seasonal procedure demand, optimizes ad spend, and tracks campaign ROI across all channels.', interacts: 'Operations AI, Patient Engagement AI' },
    { name: 'Patient Engagement AI', func: 'Automates pre-op and post-op instructions, sends satisfaction scoring requests, predicts no-shows, triggers proactive rescheduling, and surfaces complementary procedure upsells.', interacts: 'Recovery AI, Marketing AI, VIP AI' },
    { name: 'VIP AI', func: 'Predicts VIP patient needs, suggests personalized treatment bundles, automates concierge notifications, ensures scheduling priority, and monitors high-value client satisfaction.', interacts: 'Patient Engagement AI, Marketing AI' },
    { name: 'Operations AI', func: 'Forecasts peak procedure demand, optimizes multi-clinic staffing and OR utilization, compares location performance, and recommends marketing and expansion strategies.', interacts: 'All staff dashboards' },
    { name: 'Assistant AI', func: 'Automates OR checklists, tracks instruments and implants, flags expired or missing items, optimizes OR turnaround prep, and notifies staff for consumable restocking.', interacts: 'Surgery AI, Anesthesia AI' }
  ];

  const differentiators = [
    { title: 'AI Risk Scoring & 3D Simulation', desc: 'Clinical AI calculates per-patient procedure risk scores and generates predicted 3D aesthetic outcome simulations — giving surgeons and patients a data-driven basis for every treatment decision.' },
    { title: 'Real-Time OR Intelligence', desc: 'Surgery AI and Anesthesia AI run simultaneously during every procedure — monitoring instruments, implants, vitals, and anesthesia response with immediate alerts for any intraoperative deviation.' },
    { title: 'Photo-Based Recovery Monitoring', desc: 'Recovery AI analyzes patient-uploaded daily healing photos against benchmarks, detects early complication indicators, and adjusts physiotherapy plans before follow-up visits are scheduled.' },
    { title: 'Integrated VIP & Marketing Engine', desc: 'VIP AI manages concierge-level patient relationships while Marketing AI drives lead conversion, seasonal campaign planning, and procedure package optimization — all from a unified dashboard.' }
  ];

  const plasticAgentBadges = ['Clinical AI', 'Anesthesia AI', 'Pre-Op AI', 'Surgery AI', 'Recovery AI', 'Marketing AI', 'Patient AI', 'VIP AI', 'Operations AI', 'Assistant AI'];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBg}></div>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <h1 className={styles.title}>Plastic Surgery Clinic Tenant</h1>
            <p className={styles.subtitle}>
              An AI-first, multi-location plastic and aesthetic surgery solution — managing pre-op planning, real-time OR intelligence, photo-based recovery monitoring, VIP patient management, and franchise analytics as an isolated sub-tenant under the Hypoocrates SaaS.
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
              Hypoocrates hosts specialized clinic tenants under one shared framework. The Plastic Surgery Tenant operates in full data isolation while leveraging shared authentication, legal compliance infrastructure, and cross-specialty referral pathways — receiving patients from dermatology and sending post-op patients to physiotherapy and nutrition.
            </p>
          </div>
          <div className={styles.saasGrid}>
            <Card className={styles.saasCard}>
              <h3>Parent SaaS Platform</h3>
              <p>Provides global infrastructure: authentication, HIPAA/GDPR compliance, digital consent management, centralized billing, and a unified patient profile accessible across all connected specialties with per-tenant access control.</p>
              <div className={styles.specialtiesList}>
                {parentSaaSClinics.map((spec, i) => (
                  <span key={i} className={`${styles.pill} ${spec.active ? styles.activePill : ''}`}>
                    {spec.name}{spec.active ? ' (Active Tenant)' : ''}
                  </span>
                ))}
              </div>
            </Card>
            <Card className={styles.saasCard}>
              <h3>Plastic Surgery Sub-Tenant</h3>
              <ul className={styles.featureList}>
                <li><strong>Isolated Data Scopes:</strong> Separate surgical records, imaging files, consent documents, implant logs, and billing per location — with full legal audit trail.</li>
                <li><strong>Multi-Location Support:</strong> Franchise branches with unified admin override, comparative OR utilization KPIs, and surgeon performance analytics.</li>
                <li><strong>Cross-Specialty Referrals:</strong> Receives referrals from dermatology; sends post-op patients to physiotherapy for recovery and nutrition for healing-optimized dietary plans.</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.altBg}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Multi-Level Architecture</h2>
            <p className={styles.sectionSubtitle}>How plastic surgery clinics, branches, and AI agents are layered within the platform.</p>
          </div>
          <div className={styles.showcaseArchitecture}>
            <div className={styles.archTier}>
              <div className={styles.tierTitleBadge}>Tier 1: Unified Franchise Management</div>
              <div className={styles.archGrid}>
                <div className={styles.archShowcaseCard}>
                  <h4>Admin Control Portal</h4>
                  <p>Single login admin override to manage staff access, OR scheduling templates, procedure service menus, and consolidated performance metrics across all plastic surgery locations.</p>
                </div>
                <div className={styles.archShowcaseCard}>
                  <h4>Consolidated Analytics</h4>
                  <p>Aggregates OR utilization, procedure volumes, surgeon performance, lead conversion rates, marketing ROI, patient satisfaction scores, and complication tracking across the franchise.</p>
                </div>
                <div className={styles.archShowcaseCard}>
                  <h4>Operations AI</h4>
                  <p>Franchise-wide predictive engine that forecasts procedure demand, optimizes surgeon and OR scheduling, identifies high-performing locations, and recommends targeted marketing campaigns by region.</p>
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
                      <p>Separate surgical records, imaging files, implant logs, consent documents, and billing (Tables: Patients, Consultations, PrePostPhotos, Surgeries, Appointments, Staff, Inventory) — zero data bleed, full legal audit trail per branch.</p>
                    </div>
                    <div className={styles.branchSubCard}>
                      <h5>Automated branch website</h5>
                      <p>Public-facing portal with AI consultation booking, surgeon profiles, before/after gallery, procedure packages, and online intake forms.</p>
                    </div>
                  </div>
                  <div className={styles.archSubRowLine}></div>
                  <div className={styles.branchStaffRow}>
                    <span>Surgeon Terminal</span>
                    <span>Anesthesiologist</span>
                    <span>OR Nurse Terminal</span>
                    <span>Coordinator Terminal</span>
                  </div>
                </div>
                <div className={`${styles.archShowcaseCard} ${styles.branchActiveBorder}`}>
                  <span className={styles.activePillTag}>Location 2 (Branch B)</span>
                  <div className={styles.branchSubGrid}>
                    <div className={styles.branchSubCard}>
                      <h5>Isolated SQL database</h5>
                      <p>HIPAA-compliant encrypted storage (Tables: Patients, Consultations, PrePostPhotos, Surgeries, Appointments, Staff, Inventory) for surgical imaging, consent forms, implant records, and post-op recovery data with full audit trail.</p>
                    </div>
                    <div className={styles.branchSubCard}>
                      <h5>Automated branch website</h5>
                      <p>Synced OR calendar, procedure catalogue, VIP patient portal, recovery photo upload hub, and aesthetic consultation booking.</p>
                    </div>
                  </div>
                  <div className={styles.archSubRowLine}></div>
                  <div className={styles.branchStaffRow}>
                    <span>Surgeon Terminal</span>
                    <span>Recovery Specialist</span>
                    <span>VIP Coordinator</span>
                    <span>Marketing Terminal</span>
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
                {plasticAgentBadges.map((agent, i) => (
                  <div key={i} className={styles.agentShowcaseBadge}>
                    <span>{agent}</span>
                  </div>
                ))}
              </div>
              <p className={styles.archFlowDescription}>
                Ten AI agents collaborate via the Orchestrator in real-time — e.g. Pre-Op AI detects a contraindication risk, Clinical AI adjusts the procedure recommendation, Anesthesia AI recalculates dosage, Patient Engagement AI notifies the patient of pre-op changes, and the surgeon receives an updated risk-scored brief before entering the OR.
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
            <h2 className={styles.sectionTitle}>Patient Journey Inside Plastic Surgery Tenant</h2>
            <p className={styles.sectionSubtitle}>
              From first consultation to VIP long-term follow-up — how pre-op AI, real-time OR intelligence, photo-based recovery, and concierge management work in sync at every stage.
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
                Ten specialized AI agents covering pre-op planning, real-time surgical monitoring, recovery tracking, VIP management, and franchise marketing — all coordinated in real-time.
              </p>
            </div>
            <div className={styles.scrollControlsRow}>
              <div className={styles.scrollButtonGroup}>
                <button onClick={() => handleAgentsScroll('left')} className={`${styles.scrollNavBtn} ${!canScrollAgentsLeft ? styles.scrollDisabled : ''}`} disabled={!canScrollAgentsLeft} aria-label="Scroll left">←</button>
                <button onClick={() => handleAgentsScroll('right')} className={`${styles.scrollNavBtn} ${!canScrollAgentsRight ? styles.scrollDisabled : ''}`} disabled={!canScrollAgentsRight} aria-label="Scroll right">→</button>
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
            <h2 className={styles.sectionTitle}>Plastic Surgery–Specific Features</h2>
            <p className={styles.sectionSubtitle}>Purpose-built modules for aesthetic and reconstructive surgery — far beyond generic clinic management software.</p>
          </div>
          <div className={styles.gridThreeCol}>
            <Card className={styles.featureBlock}>
              <h3>Pre-Op AI & 3D Simulation</h3>
              <ul>
                <li>Pre-Op AI analyzes medical history, labs, and imaging to generate a full risk score before the surgeon reviews</li>
                <li>Clinical AI generates predicted 3D aesthetic outcome simulations from patient imaging data</li>
                <li>Contraindication flagging and complication probability scoring per procedure</li>
                <li>Digital consent form collection with automated legal document storage and audit trail</li>
              </ul>
            </Card>
            <Card className={styles.featureBlock}>
              <h3>Real-Time OR & Anesthesia Intelligence</h3>
              <ul>
                <li>Surgery AI tracks instruments, implants, anesthesia events, and procedure steps in real time</li>
                <li>Anesthesia AI monitors intraoperative vitals and raises immediate alerts for anomalies</li>
                <li>Implant batch tracking with sterility verification and expiry alerts per OR session</li>
                <li>Auto-logged surgical event record published to patient medical file on procedure completion</li>
              </ul>
            </Card>
            <Card className={styles.featureBlock}>
              <h3>Recovery, VIP & Marketing Modules</h3>
              <ul>
                <li>Recovery AI evaluates daily healing photos from the patient portal against benchmark timelines</li>
                <li>VIP AI manages concierge scheduling, exclusive packages, and loyalty milestone notifications</li>
                <li>Marketing AI segments leads, predicts seasonal demand, and optimizes campaign ROI by procedure type</li>
                <li>Cross-specialty referral pathways to physiotherapy and nutrition for holistic post-op care</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Key Differentiators</h2>
            <p className={styles.sectionSubtitle}>Why plastic surgery clinics choose the Hypoocrates AI-first model.</p>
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
