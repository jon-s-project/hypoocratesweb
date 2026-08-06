"use client";

import { useState, useRef, useEffect } from 'react';
import styles from './page.module.css';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import AnimateIn from '@/components/ui/AnimateIn';

export default function DermatologySolutionPage() {
  const [activeCategory, setActiveCategory] = useState('clinical');
  const [activeRole, setActiveRole] = useState('dermatologist');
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
    { id: 'clinical', name: 'Clinical & Cosmetic', roles: ['dermatologist', 'nurse', 'cosmetictechnician', 'sterilization', 'labtech'] },
    { id: 'frontoffice', name: 'Front Desk & Billing', roles: ['receptionist', 'finance', 'marketing'] },
    { id: 'management', name: 'Management & Ops', roles: ['manager', 'inventory', 'itadmin'] }
  ];

  const parentSaaSClinics = [
    { name: 'Dental', active: false },
    { name: 'Dermatology', active: true },
    { name: 'Plastic Surgery', active: false },
    { name: 'Nutrition', active: false },
    { name: 'Physiotherapy', active: false }
  ];

  const rolesData = {
    manager: {
      title: 'Admin / Clinic Owner',
      category: 'Management & Admin',
      dashboard: 'Multi-location KPIs, revenue charts, staff performance overview, treatment analytics, occupancy per location, and consolidated financial reports.',
      agentName: 'Operations AI',
      agentFuncs: 'Predicts busy periods across all locations, optimizes staff scheduling by patient load, forecasts revenue per branch, and identifies underperforming services or clinics.'
    },
    dermatologist: {
      title: 'Dermatologist',
      category: 'Clinical Staff',
      dashboard: 'Daily schedule, full patient panel with skin history, uploaded images and photo comparisons, prior treatment notes, prescription logs, and AI-flagged alerts.',
      agentName: 'Clinical AI',
      agentFuncs: 'Analyzes patient photos for skin condition severity (acne, moles, rashes), suggests treatment plans based on patient history, highlights contraindications and allergic reactions, and flags patients due for follow-up.'
    },
    nurse: {
      title: 'Nurse / Medical Assistant',
      category: 'Clinical Support',
      dashboard: 'Procedure queue for the day, patient vitals and prep notes, allergy screening checklists, assigned treatment details, and consumables tracker.',
      agentName: 'Assistant AI',
      agentFuncs: 'Generates automatic preparation checklists per treatment type, recommends daily supply needs based on procedure schedule, and sends alerts for critical vitals or allergy flags.'
    },
    cosmetictechnician: {
      title: 'Cosmetic Technician / Aesthetician',
      category: 'Cosmetic Staff',
      dashboard: 'Session list with patient skin profiles, treatment logs per session, before-and-after photo upload, equipment usage tracker, and inventory of laser devices and serums.',
      agentName: 'Aesthetic AI',
      agentFuncs: 'Suggests treatment parameters (laser intensity, peel depth) based on skin type and history, notifies when equipment needs maintenance or calibration, and tracks session trends for repeat procedures.'
    },
    receptionist: {
      title: 'Receptionist / Front Desk',
      category: 'Front Office',
      dashboard: 'Appointment calendar with provider and procedure filters, patient check-in queue, registration forms with linked patient records, billing and insurance status, and live arrival alerts.',
      agentName: 'Reception AI',
      agentFuncs: 'Auto-suggests available slots based on provider availability, predicts no-shows or late cancellations, flags scheduling conflicts, and sends automated SMS/email reminders to patients.'
    },
    finance: {
      title: 'Billing / Finance Staff',
      category: 'Finance & Operations',
      dashboard: 'Invoice management, payment logs by method (card, PayPal, cash), insurance claims tracker, outstanding balance alerts, and revenue trend graphs per location.',
      agentName: 'Finance AI',
      agentFuncs: 'Flags overdue invoices, monitors cash flow anomalies, predicts treatment-based revenue, forecasts monthly earnings per location, and automates insurance pre-authorization checks.'
    },
    inventory: {
      title: 'Inventory Manager',
      category: 'Finance & Operations',
      dashboard: 'Stock levels for dermatology consumables (peels, laser tips, serums, injectables), purchase order management, and equipment maintenance schedule.',
      agentName: 'Inventory AI',
      agentFuncs: 'Predicts supply consumption per scheduled procedure type, auto-triggers low-stock alerts, recommends reorder quantities based on usage trends, and coordinates with Aesthetic AI on equipment needs.'
    },
    marketing: {
      title: 'Marketing Coordinator',
      category: 'Finance & Operations',
      dashboard: 'Campaign metrics, patient retention lists, procedure-based promotion tools, and social engagement tracking.',
      agentName: 'Marketing AI',
      agentFuncs: 'Recommends patient retention campaigns, targets promotions based on treatment history (e.g., follow-up peels), predicts patient churn, and automates post-treatment skincare newsletter campaigns.'
    },
    sterilization: {
      title: 'Sterilization Tech',
      category: 'Clinical Support',
      dashboard: 'Instrument sterilization logs, autoclave cycle records, room prep checklists for procedures, and compliance audit trail.',
      agentName: 'Sterilization AI',
      agentFuncs: 'Automates sterilization cycle logging, optimizes instrument turnover between procedures, alerts when testing cycles are overdue, and tracks compliance for HIPAA/infection-control standards.'
    },
    labtech: {
      title: 'Lab Technician',
      category: 'Clinical Support',
      dashboard: 'Skin biopsy order queue, pathology result logs, lab processing timelines, and result urgency classification.',
      agentName: 'Lab AI',
      agentFuncs: 'Optimizes biopsy lab processing queue, predicts result turnaround times, highlights critical or high-priority pathology results, and coordinates findings with the dermatologist dashboard.'
    },
    itadmin: {
      title: 'IT Admin / SysAdmin',
      category: 'Operations & IT',
      dashboard: 'System health metrics, encrypted storage status, user access control logs, HIPAA compliance audit, backup schedules, and API integration monitoring.',
      agentName: 'IT AI',
      agentFuncs: 'Runs continuous diagnostics, identifies security anomalies or suspicious login patterns, monitors GDPR/HIPAA data compliance, and auto-resolves minor performance issues.'
    }
  };

  const patientJourney = [
    {
      title: '1. Online Booking',
      detail: 'Patient books online or in-clinic, selecting a dermatologist, nurse, or cosmetic technician. Reception AI analyzes calendar efficiency, suggests the best available slot, and sends instant confirmation with a pre-appointment skin history form.'
    },
    {
      title: '2. Check-In',
      detail: 'Receptionist verifies patient details, insurance, and consent forms at the front desk. Check-in notification is pushed instantly to the assigned dermatologist and nurse dashboards, with Clinical AI pre-loading the skin history and flagged alerts.'
    },
    {
      title: '3. Consultation & Exam',
      detail: 'Dermatologist performs a skin examination, reviews prior images, and documents findings. Clinical AI suggests potential diagnoses or treatment plans based on history and flags contraindications or mole monitoring urgencies.'
    },
    {
      title: '4. Treatment / Procedure',
      detail: 'Cosmetic technician performs the procedure with Aesthetic AI suggesting optimal parameters per skin type. Session logs are captured automatically, before-and-after photos are uploaded, and supply usage is tracked in real time.'
    },
    {
      title: '5. Prescription & Follow-Up Plan',
      detail: 'Dermatologist prescribes medications or a skincare routine. Follow-up appointments are auto-scheduled. Post-treatment instructions and preventive care reminders are sent directly to the patient portal.'
    },
    {
      title: '6. Billing & Checkout',
      detail: 'Finance staff processes the invoice. Finance AI checks billing accuracy, logs the payment method, and files any insurance claims. Patient receives a digital receipt and is enrolled in retention campaigns by Marketing AI.'
    }
  ];

  const aiAgentsList = [
    { name: 'Reception AI', func: 'Handles patient booking inquiries, predicts no-shows, and optimizes the appointment calendar.', interacts: 'Clinical AI, Operations AI, Marketing AI' },
    { name: 'Clinical AI', func: 'Analyzes skin images, suggests diagnoses and treatment plans, flags contraindications and follow-up urgencies.', interacts: 'Finance AI, Reception AI, Lab AI' },
    { name: 'Aesthetic AI', func: 'Optimizes cosmetic procedure parameters, tracks sessions, and alerts on equipment maintenance needs.', interacts: 'Inventory AI, Assistant AI' },
    { name: 'Operations AI', func: 'Forecasts busy periods, optimizes multi-location staffing, and identifies underperforming branches.', interacts: 'All staff dashboards' },
    { name: 'Finance AI', func: 'Monitors revenue flows, flags overdue invoices, and automates insurance pre-authorizations.', interacts: 'Clinical AI, Reception AI' },
    { name: 'Inventory AI', func: 'Predicts supply consumption by procedure type and triggers automated low-stock purchase orders.', interacts: 'Assistant AI, Aesthetic AI' },
    { name: 'Assistant AI', func: 'Generates preparation checklists per procedure, tracks vitals, and recommends daily supply needs.', interacts: 'Clinical AI, Inventory AI' },
    { name: 'Marketing AI', func: 'Automates skincare newsletters, targets promotions by treatment history, and predicts patient churn.', interacts: 'Reception AI, Finance AI' },
    { name: 'Lab AI', func: 'Manages biopsy queue, predicts lab turnaround, and highlights critical pathology results.', interacts: 'Clinical AI, Inventory AI' },
    { name: 'IT AI', func: 'Monitors system health, detects security anomalies, and ensures HIPAA/GDPR compliance.', interacts: 'All staff dashboards' }
  ];

  const differentiators = [
    { title: 'AI-Powered Skin Analysis', desc: 'Clinical AI analyzes uploaded patient photos to assess skin condition severity, mole changes, and treatment progression over time.' },
    { title: 'Multi-Location Franchise View', desc: 'Clinic owners see consolidated KPIs across all branches, compare performance, and push standardized pricing or promotions instantly.' },
    { title: 'Cosmetic Procedure Intelligence', desc: 'Aesthetic AI suggests optimized parameters per patient skin type, monitors session logs, and keeps equipment maintenance on schedule.' },
    { title: 'HIPAA & GDPR Compliant By Design', desc: 'Patient health data and skin images are encrypted, access-controlled by role, and fully auditable — built to the highest compliance standards.' }
  ];

  const dermaAgentBadges = ['Reception AI', 'Clinical AI', 'Aesthetic AI', 'Finance AI', 'Inventory AI', 'Assistant AI', 'Lab AI', 'Marketing AI', 'IT AI'];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBg}></div>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <h1 className={styles.title}>Dermatology Clinic Tenant</h1>
            <p className={styles.subtitle}>
              An AI-first, multi-location dermatology software solution running as an isolated sub-tenant under the main Hypoocrates SaaS — from skin consultations to cosmetic procedures.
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
              Hypoocrates hosts specialized clinic tenants under one shared framework. The Dermatology Tenant operates in full isolation while leveraging the shared auth, security, and billing infrastructure.
            </p>
          </div>
          <div className={styles.saasGrid}>
            <Card className={styles.saasCard}>
              <h3>Parent SaaS Platform</h3>
              <p>Provides global infrastructure such as authentication, HIPAA/GDPR compliance, billing, and system audits shared across all specialty tenants.</p>
              <div className={styles.specialtiesList}>
                {parentSaaSClinics.map((spec, i) => (
                  <span key={i} className={`${styles.pill} ${spec.active ? styles.activePill : ''}`}>
                    {spec.name}{spec.active ? ' (Active Tenant)' : ''}
                  </span>
                ))}
              </div>
            </Card>
            <Card className={styles.saasCard}>
              <h3>Dermatology Sub-Tenant</h3>
              <ul className={styles.featureList}>
                <li><strong>Isolated Data Scopes:</strong> Separate patient records, skin images, treatment logs, and billing per location.</li>
                <li><strong>Multi-Location Support:</strong> Franchise branches with unified admin override and cross-location analytics.</li>
                <li><strong>Role-Based Access:</strong> Each staff member sees only what is relevant to their role — no clutter, no risk.</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.altBg}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Multi-Level Architecture</h2>
            <p className={styles.sectionSubtitle}>How dermatology clinics, branches, and AI agents are layered within the platform.</p>
          </div>
          <div className={styles.showcaseArchitecture}>
            <div className={styles.archTier}>
              <div className={styles.tierTitleBadge}>Tier 1: Unified Franchise Management</div>
              <div className={styles.archGrid}>
                <div className={styles.archShowcaseCard}>
                  <h4>Admin Control Portal</h4>
                  <p>Single login admin override to review clinic settings, staff, service menus, and user permissions across all dermatology locations.</p>
                </div>
                <div className={styles.archShowcaseCard}>
                  <h4>Consolidated Analytics</h4>
                  <p>Aggregates revenue tracking, treatment logs, active appointments, cosmetic procedure popularity, and inventory across the franchise.</p>
                </div>
                <div className={styles.archShowcaseCard}>
                  <h4>Operations AI</h4>
                  <p>Franchise-wide predictive engine that forecasts patient load, optimizes staffing across branches, and identifies revenue opportunities.</p>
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
                      <p>Separate skin imaging records, treatment logs, prescriptions, and patient billing with zero data bleed across locations.</p>
                    </div>
                    <div className={styles.branchSubCard}>
                      <h5>Automated branch website</h5>
                      <p>Dedicated public portal with AI booking chatbot, treatment services, and dermatologist profiles synced from the SaaS.</p>
                    </div>
                  </div>
                  <div className={styles.archSubRowLine}></div>
                  <div className={styles.branchStaffRow}>
                    <span>Dermatologist Terminal</span>
                    <span>Nurse Terminal</span>
                    <span>Receptionist Terminal</span>
                    <span>Cosmetic Tech Terminal</span>
                  </div>
                </div>
                <div className={`${styles.archShowcaseCard} ${styles.branchActiveBorder}`}>
                  <span className={styles.activePillTag}>Location 2 (Branch B)</span>
                  <div className={styles.branchSubGrid}>
                    <div className={styles.branchSubCard}>
                      <h5>Isolated SQL database</h5>
                      <p>Complete data isolation guaranteeing legal security, HIPAA compliance, and full audit trail per location.</p>
                    </div>
                    <div className={styles.branchSubCard}>
                      <h5>Automated branch website</h5>
                      <p>Synced calendar, cosmetic treatment services, and online patient skin history intake forms.</p>
                    </div>
                  </div>
                  <div className={styles.archSubRowLine}></div>
                  <div className={styles.branchStaffRow}>
                    <span>Dermatologist Terminal</span>
                    <span>Nurse Terminal</span>
                    <span>Receptionist Terminal</span>
                    <span>Cosmetic Tech Terminal</span>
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
                {dermaAgentBadges.map((agent, i) => (
                  <div key={i} className={styles.agentShowcaseBadge}>
                    <span>{agent}</span>
                  </div>
                ))}
              </div>
              <p className={styles.archFlowDescription}>
                AI Agents are deployed locally inside each branch and communicate in real-time via our AI Orchestrator — e.g. Clinical AI identifies a treatment plan, triggering Inventory AI to check supplies, Finance AI to forecast revenue, and Reception AI to schedule a follow-up.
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
            <h2 className={styles.sectionTitle}>Patient Journey Inside Dermatology Tenant</h2>
            <p className={styles.sectionSubtitle}>
              How clinical, cosmetic, and administrative systems coordinate automatically at every stage.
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
                The AI Orchestrator is the central hub coordinating all dermatology-specific agents in real-time across every role.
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
            <h2 className={styles.sectionTitle}>Dermatology-Specific Features</h2>
            <p className={styles.sectionSubtitle}>Purpose-built tools for skin clinics — beyond generic clinic management software.</p>
          </div>
          <div className={styles.gridThreeCol}>
            <Card className={styles.featureBlock}>
              <h3>Skin Imaging & Tracking</h3>
              <ul>
                <li>Upload patient photos per session with timestamp and provider attribution</li>
                <li>Side-by-side photo comparisons to visualize treatment progress over time</li>
                <li>Clinical AI image analysis for acne severity, mole monitoring, and rash classification</li>
                <li>Consent-based image storage with encrypted HIPAA-compliant access controls</li>
              </ul>
            </Card>
            <Card className={styles.featureBlock}>
              <h3>Cosmetic Treatment Packages</h3>
              <ul>
                <li>Pre-built session plans for laser therapy, chemical peels, and microneedling</li>
                <li>Cosmetic injectable tracking with dosage and provider logs per session</li>
                <li>Package billing and progress milestones tied directly to patient records</li>
                <li>Aesthetic AI parameter suggestions per skin type and treatment history</li>
              </ul>
            </Card>
            <Card className={styles.featureBlock}>
              <h3>Preventive Care & Prescriptions</h3>
              <ul>
                <li>Dermatology-specific prescription tracking with skincare routine assignments</li>
                <li>Automated follow-up scheduling and mole monitoring reminders</li>
                <li>Sun protection, seasonal skin check, and preventive care alert campaigns</li>
                <li>Patient portal access to treatment history, prescriptions, and post-care guides</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Key Differentiators</h2>
            <p className={styles.sectionSubtitle}>Why dermatology clinics choose the Hypoocrates AI-first model.</p>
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
