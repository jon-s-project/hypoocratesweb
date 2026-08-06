"use client";

import { useState, useRef, useEffect } from 'react';
import styles from './page.module.css';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import AnimateIn from '@/components/ui/AnimateIn';

export default function ENTSolutionPage() {
  const [activeCategory, setActiveCategory] = useState('clinical');
  const [activeRole, setActiveRole] = useState('entspecialist');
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
    { id: 'clinical', name: 'Clinical & Surgical', roles: ['entspecialist', 'audiologist', 'nurse', 'surgicalcoordinator'] },
    { id: 'frontoffice', name: 'Front Desk & Billing', roles: ['receptionist', 'finance'] },
    { id: 'management', name: 'Management & Ops', roles: ['manager', 'itadmin'] }
  ];

  const parentSaaSClinics = [
    { name: 'Dental', active: false },
    { name: 'Dermatology', active: false },
    { name: 'ENT', active: true },
    { name: 'Plastic Surgery', active: false },
    { name: 'Physiotherapy', active: false }
  ];

  const rolesData = {
    manager: {
      title: 'Clinic Manager / Admin',
      category: 'Management & Admin',
      dashboard: 'Multi-location revenue overview, patient flow analytics, staff performance metrics, occupancy per location, ENT procedure volume trends, and consolidated financial reports.',
      agentName: 'Operations AI',
      agentFuncs: 'Predicts peak patient hours across all locations, optimizes staff scheduling by procedure load, forecasts monthly revenue per branch, identifies underperforming clinics, and flags bottlenecks like overbooked slots or staff absences.'
    },
    entspecialist: {
      title: 'ENT Specialist / Doctor',
      category: 'Clinical Staff',
      dashboard: 'Daily patient schedule, full patient history with ENT-specific records, audiograms, endoscopy and laryngoscopy images, treatment plans, surgery schedules, and prescription logs.',
      agentName: 'Clinical AI',
      agentFuncs: 'Analyzes audiograms and endoscopy images for abnormalities, suggests ENT-specific diagnoses (sinusitis, otitis, tonsillitis, sleep apnea), recommends treatment plans, generates urgency alerts for critical findings, and flags patients due for follow-up reassessment.'
    },
    audiologist: {
      title: 'Audiologist',
      category: 'Clinical Staff',
      dashboard: 'Hearing test scheduling, audiometry and tympanometry result logs, patient hearing improvement tracking over time, and hearing aid prescription records.',
      agentName: 'Diagnostic AI',
      agentFuncs: 'Analyzes audiogram patterns for early hearing loss detection, suggests appropriate hearing aid options based on audiogram profiles, flags significant hearing decline between sessions, and sends automated reassessment reminders to the ENT specialist.'
    },
    nurse: {
      title: 'Nurse / Medical Assistant',
      category: 'Clinical Support',
      dashboard: 'Room preparation checklists, pre-op and post-op procedure guides, patient vitals monitoring, assigned treatment notes, and instrument readiness tracker.',
      agentName: 'Assistant AI',
      agentFuncs: 'Tracks patient preparation status and flags incomplete pre-op steps, monitors vitals for abnormal readings, triggers instrument sterilization reminders, guides workflow sequencing between exam rooms, and alerts on missing surgical consumables.'
    },
    surgicalcoordinator: {
      title: 'Surgical Coordinator',
      category: 'Clinical Support',
      dashboard: 'Operating room scheduling, instrument and equipment tracker, surgery outcome logs, pre-op checklist status per patient, and post-op follow-up schedule.',
      agentName: 'Surgery AI',
      agentFuncs: 'Predicts accurate surgery durations based on procedure type and patient history, suggests optimal OR room allocation, flags missing or un-sterilized instruments before surgery, alerts on scheduling conflicts across locations, and tracks post-operative outcomes.'
    },
    receptionist: {
      title: 'Receptionist / Front Desk',
      category: 'Front Office',
      dashboard: 'Appointment calendar with provider and procedure filters, live patient check-in queue, patient intake and insurance verification forms, and late arrival or cancellation alerts.',
      agentName: 'Scheduler AI',
      agentFuncs: 'Optimizes booking slots to minimize waiting times, auto-assigns appointments to the most appropriate provider, detects and flags double-bookings, validates insurance details at intake, and sends automated appointment reminders via SMS and email.'
    },
    finance: {
      title: 'Billing / Accountant',
      category: 'Finance & Operations',
      dashboard: 'Invoice and payment tracking, insurance claims management, revenue trend graphs per location, overdue payment alerts, and claim rejection logs.',
      agentName: 'Finance AI',
      agentFuncs: 'Detects missed or underbilled charges, automates insurance pre-authorization submissions, forecasts monthly revenue per location, flags financial discrepancies and claim rejections, and generates overdue invoice escalation alerts.'
    },
    itadmin: {
      title: 'IT Admin / SysAdmin',
      category: 'Operations & IT',
      dashboard: 'System health metrics, encrypted storage status, user access control logs, HIPAA compliance audit trail, API integration monitoring, and backup schedules.',
      agentName: 'IT AI',
      agentFuncs: 'Runs continuous system diagnostics, detects suspicious login attempts or access anomalies, monitors HIPAA and GDPR data compliance, ensures ENT diagnostic integrations (audiometer, endoscopy) remain connected, and auto-resolves minor performance issues.'
    }
  };

  const patientJourney = [
    {
      title: '1. Booking & Intake',
      detail: 'Patient books online or via self-check-in kiosk. Scheduler AI ensures no overbooking, selects the optimal slot per provider, and triggers a pre-consultation questionnaire. Intake forms are pre-populated by AI based on previous ENT visit history.'
    },
    {
      title: '2. Diagnostics & Tests',
      detail: 'Patient undergoes ENT-specific diagnostics: audiometry, tympanometry, or endoscopic examination. Diagnostic AI analyzes audiogram results in real time, flags abnormal findings, and notifies the ENT specialist with a pre-reviewed report before the consultation begins.'
    },
    {
      title: '3. Consultation & Treatment Plan',
      detail: 'ENT Specialist reviews Clinical AI suggestions alongside test results and imaging. AI highlights potential diagnoses (sinusitis, hearing loss, tonsillitis, sleep apnea), proposed treatment plans, and contraindications. Doctor reviews, modifies, and approves the plan with one click.'
    },
    {
      title: '4. Surgical Planning',
      detail: 'If surgery is required, the Surgical Coordinator receives an alert. Surgery AI predicts procedure duration, assigns an optimal OR slot, generates a pre-op instrument checklist, and coordinates room prep with the nurse. Risk assessments are auto-documented for the surgeon.'
    },
    {
      title: '5. Billing & Insurance',
      detail: 'Finance staff processes the invoice immediately post-procedure. Finance AI validates charges against the performed treatments, submits insurance pre-authorizations, logs payment, and flags any claim discrepancies before submission to avoid rejections.'
    },
    {
      title: '6. Follow-Up & Monitoring',
      detail: 'Patient receives post-treatment instructions and educational content via their portal. Diagnostic AI tracks hearing improvement between sessions. Clinical AI generates follow-up appointment reminders, audiogram reassessment alerts, and chronic ENT condition monitoring notifications.'
    }
  ];

  const aiAgentsList = [
    { name: 'Clinical AI', func: 'Analyzes audiograms and endoscopy images, suggests ENT diagnoses, flags urgent findings, and proposes treatment plans.', interacts: 'Diagnostic AI, Finance AI, Reception AI' },
    { name: 'Diagnostic AI', func: 'Evaluates audiometry results, detects early hearing loss, recommends hearing aids, and triggers specialist alerts.', interacts: 'Clinical AI, Patient Engagement AI' },
    { name: 'Scheduler AI', func: 'Optimizes appointment booking, prevents double-bookings, auto-assigns providers, and sends patient reminders.', interacts: 'Operations AI, Clinical AI, Marketing AI' },
    { name: 'Surgery AI', func: 'Predicts surgery durations, allocates OR rooms, flags missing instruments, and tracks post-op outcomes.', interacts: 'Assistant AI, Clinical AI, Inventory AI' },
    { name: 'Assistant AI', func: 'Guides room prep and pre/post-op checklists, monitors vitals, and alerts on incomplete patient preparation.', interacts: 'Surgery AI, Clinical AI' },
    { name: 'Operations AI', func: 'Forecasts multi-location patient flow, optimizes staffing, identifies bottlenecks, and highlights underperforming branches.', interacts: 'All staff dashboards' },
    { name: 'Finance AI', func: 'Detects missed charges, automates insurance pre-approvals, forecasts revenue, and flags claim rejections.', interacts: 'Clinical AI, Scheduler AI' },
    { name: 'Patient Engagement AI', func: 'Sends post-op instructions, appointment reminders, hearing health tips, and test result notifications to patients.', interacts: 'Diagnostic AI, Scheduler AI' },
    { name: 'IT AI', func: 'Monitors system health, detects security anomalies, ensures ENT device integrations, and maintains HIPAA compliance.', interacts: 'All staff dashboards' }
  ];

  const differentiators = [
    { title: 'ENT Diagnostic Integration', desc: 'Audiometry, tympanometry, and endoscopy results feed directly into the platform. Clinical AI pre-reviews all results before the doctor opens the consultation.' },
    { title: 'Surgical Coordination Intelligence', desc: 'Surgery AI predicts procedure durations, optimizes OR allocation, and generates pre-op checklists — reducing cancellations and surgical delays.' },
    { title: 'Hearing Health Tracking', desc: 'Diagnostic AI tracks patient audiogram history over time, detects early hearing loss patterns, and recommends hearing aid options with evidence-based rationale.' },
    { title: 'Multi-Location Franchise View', desc: 'Clinic owners compare patient flow, procedure volume, and revenue across all ENT branches with Operations AI identifying and resolving cross-location inefficiencies.' }
  ];

  const entAgentBadges = ['Clinical AI', 'Diagnostic AI', 'Scheduler AI', 'Surgery AI', 'Assistant AI', 'Operations AI', 'Finance AI', 'Patient AI', 'IT AI'];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBg}></div>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <div className={styles.heroBadge}>ENT Clinic Tenant</div>
            <h1 className={styles.title}>ENT Clinic Tenant</h1>
            <p className={styles.subtitle}>
              An AI-first, multi-location otolaryngology software solution — managing ear, nose, throat, audiology, and surgical workflows as an isolated sub-tenant under the Hypoocrates SaaS.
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
              Hypoocrates hosts specialized clinic tenants under one shared framework. The ENT Tenant operates in full isolation while leveraging shared authentication, compliance infrastructure, and multi-specialty patient records.
            </p>
          </div>
          <div className={styles.saasGrid}>
            <Card className={styles.saasCard}>
              <h3>Parent SaaS Platform</h3>
              <p>Provides global infrastructure: authentication, HIPAA/GDPR compliance, billing, and cross-specialty patient records shared across all tenants with controlled access per specialty.</p>
              <div className={styles.specialtiesList}>
                {parentSaaSClinics.map((spec, i) => (
                  <span key={i} className={`${styles.pill} ${spec.active ? styles.activePill : ''}`}>
                    {spec.name}{spec.active ? ' (Active Tenant)' : ''}
                  </span>
                ))}
              </div>
            </Card>
            <Card className={styles.saasCard}>
              <h3>ENT Sub-Tenant</h3>
              <ul className={styles.featureList}>
                <li><strong>Isolated Data Scopes:</strong> Separate audiograms, endoscopy records, surgical logs, and billing per location.</li>
                <li><strong>Multi-Location Support:</strong> Franchise branches with unified admin override and cross-location analytics.</li>
                <li><strong>Cross-Tenant Patient Records:</strong> Patients visiting multiple specialties share a unified profile with per-tenant access control.</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.altBg}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Multi-Level Architecture</h2>
            <p className={styles.sectionSubtitle}>How ENT clinics, branches, and AI agents are layered within the platform.</p>
          </div>
          <div className={styles.showcaseArchitecture}>
            <div className={styles.archTier}>
              <div className={styles.tierTitleBadge}>Tier 1: Unified Franchise Management</div>
              <div className={styles.archGrid}>
                <div className={styles.archShowcaseCard}>
                  <h4>Admin Control Portal</h4>
                  <p>Single login admin override to manage clinic settings, staff access, service menus, and consolidated ENT performance metrics across all locations.</p>
                </div>
                <div className={styles.archShowcaseCard}>
                  <h4>Consolidated Analytics</h4>
                  <p>Aggregates revenue, procedure volumes (audiology, surgery, endoscopy), active appointments, patient satisfaction scores, and staff efficiency across the franchise.</p>
                </div>
                <div className={styles.archShowcaseCard}>
                  <h4>Operations AI</h4>
                  <p>Franchise-wide predictive engine that forecasts patient load, optimizes cross-branch staffing, highlights underperforming locations, and suggests resource reallocation.</p>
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
                      <p>Separate audiograms, endoscopy images, surgical records, and billing — zero data bleed across locations.</p>
                    </div>
                    <div className={styles.branchSubCard}>
                      <h5>Automated branch website</h5>
                      <p>Public portal with AI booking chatbot, ENT specialist profiles, and online symptom intake forms.</p>
                    </div>
                  </div>
                  <div className={styles.archSubRowLine}></div>
                  <div className={styles.branchStaffRow}>
                    <span>ENT Doctor Terminal</span>
                    <span>Audiologist Terminal</span>
                    <span>Nurse Terminal</span>
                    <span>Receptionist Terminal</span>
                  </div>
                </div>
                <div className={`${styles.archShowcaseCard} ${styles.branchActiveBorder}`}>
                  <span className={styles.activePillTag}>Location 2 (Branch B)</span>
                  <div className={styles.branchSubGrid}>
                    <div className={styles.branchSubCard}>
                      <h5>Isolated SQL database</h5>
                      <p>Complete data isolation with HIPAA-compliant storage, encrypted imaging, and full audit trail per location.</p>
                    </div>
                    <div className={styles.branchSubCard}>
                      <h5>Automated branch website</h5>
                      <p>Synced calendar, surgical and audiology services, and self-check-in patient intake portal.</p>
                    </div>
                  </div>
                  <div className={styles.archSubRowLine}></div>
                  <div className={styles.branchStaffRow}>
                    <span>ENT Doctor Terminal</span>
                    <span>Audiologist Terminal</span>
                    <span>Surgical Coordinator</span>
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
                {entAgentBadges.map((agent, i) => (
                  <div key={i} className={styles.agentShowcaseBadge}>
                    <span>{agent}</span>
                  </div>
                ))}
              </div>
              <p className={styles.archFlowDescription}>
                AI Agents are deployed locally inside each branch and communicate through the AI Orchestrator in real-time — e.g. Diagnostic AI detects an abnormal audiogram, Clinical AI flags it as urgent, Scheduler AI blocks an urgent follow-up slot, and Patient Engagement AI notifies the patient instantly.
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
            <h2 className={styles.sectionTitle}>Patient Journey Inside ENT Tenant</h2>
            <p className={styles.sectionSubtitle}>
              How clinical diagnostics, surgical coordination, and administrative systems work in sync at every stage.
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
                Nine specialized AI agents collaborate in real-time, handling everything from audiogram analysis to surgical planning and revenue forecasting.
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
            <h2 className={styles.sectionTitle}>ENT-Specific Features</h2>
            <p className={styles.sectionSubtitle}>Purpose-built tools for otolaryngology — far beyond generic clinic management software.</p>
          </div>
          <div className={styles.gridThreeCol}>
            <Card className={styles.featureBlock}>
              <h3>Diagnostic Test Integration</h3>
              <ul>
                <li>Audiometry and tympanometry results captured and auto-analyzed by Diagnostic AI</li>
                <li>Endoscopy and laryngoscopy image storage with annotated AI findings</li>
                <li>Sleep study result integration for sleep apnea management</li>
                <li>Abnormal result flags surfaced to the ENT doctor before consultation</li>
              </ul>
            </Card>
            <Card className={styles.featureBlock}>
              <h3>Surgical Planning & Coordination</h3>
              <ul>
                <li>Surgery AI predicts procedure durations based on historical data</li>
                <li>Automated OR scheduling with instrument readiness tracking</li>
                <li>Pre-op risk assessment and checklist generation per patient</li>
                <li>Post-operative outcome tracking and follow-up scheduling</li>
              </ul>
            </Card>
            <Card className={styles.featureBlock}>
              <h3>Hearing & Chronic ENT Monitoring</h3>
              <ul>
                <li>Longitudinal audiogram tracking to visualize hearing improvement or decline</li>
                <li>Hearing aid recommendation engine driven by Diagnostic AI</li>
                <li>Chronic condition monitoring for sinusitis, otitis, and throat disorders</li>
                <li>AI-driven follow-up reminders and patient education content delivery</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Key Differentiators</h2>
            <p className={styles.sectionSubtitle}>Why ENT clinics choose the Hypoocrates AI-first model.</p>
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
