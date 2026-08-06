"use client";

import { useState, useRef, useEffect } from 'react';
import styles from './page.module.css';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import AnimateIn from '@/components/ui/AnimateIn';

export default function DentalSolutionPage() {
  const [activeCategory, setActiveCategory] = useState('clinical');
  const [activeRole, setActiveRole] = useState('dentist');
  const [activeJourneyStep, setActiveJourneyStep] = useState(0);

  const agentsScrollRef = useRef(null);
  const [canScrollAgentsLeft, setCanScrollAgentsLeft] = useState(false);
  const [canScrollAgentsRight, setCanScrollAgentsRight] = useState(true);

  // Mouse drag scrolling state
  const [isDragActive, setIsDragActive] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftStart, setScrollLeftStart] = useState(0);

  const checkAgentsScrollLimits = () => {
    const el = agentsScrollRef.current;
    if (el) {
      const tolerance = 1; // Sensitive check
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
      el.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  const handleMouseDown = (e) => {
    const el = agentsScrollRef.current;
    if (!el) return;
    setIsDragActive(true);
    el.style.scrollBehavior = 'auto'; // Immediate drag response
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
    const walk = (x - startX) * 1.5; // Drag speed multiplier
    el.scrollLeft = scrollLeftStart - walk;
    checkAgentsScrollLimits();
  };

  const categories = [
    { id: 'clinical', name: 'Clinical & Lab', roles: ['dentist', 'assistant', 'hygienist', 'sterilization', 'labtech'] },
    { id: 'frontoffice', name: 'Front Desk & Billing', roles: ['receptionist', 'finance', 'marketing'] },
    { id: 'management', name: 'Management & Ops', roles: ['manager', 'inventory', 'itadmin'] }
  ];

  const parentSaaSClinics = [
    { name: 'Dental', active: true },
    { name: 'Dermatology', active: false },
    { name: 'Plastic Surgery', active: false },
    { name: 'Nutrition', active: false },
    { name: 'Physiotherapy', active: false }
  ];

  const rolesData = {
    manager: {
      title: 'Clinic Manager',
      category: 'Management & Admin',
      dashboard: 'Multi-location operations, staff scheduling, revenue charts, and franchise consolidated analytics.',
      agentName: 'Operations AI',
      agentFuncs: 'Predicts busy periods, suggests staff allocation adjustments, forecasts multi-branch revenue, and identifies bottlenecks.'
    },
    dentist: {
      title: 'Dentist / Specialist',
      category: 'Clinical Staff',
      dashboard: 'Patient records, interactive teeth maps, procedure history, X-rays, and AI clinical drafts.',
      agentName: 'Clinical AI',
      agentFuncs: 'Analyzes imaging/X-rays, provides diagnostic treatment suggestions, flags high-urgency cases, and auto-drafts SOAP notes.'
    },
    assistant: {
      title: 'Dental Assistant',
      category: 'Support & Assistants',
      dashboard: 'Daily procedure checklist, room preparation tasks, and instrument tracker.',
      agentName: 'Assistant AI',
      agentFuncs: 'Predicts necessary instruments per treatment type, automates room prep notifications, and coordinates sterilization logs.'
    },
    hygienist: {
      title: 'Hygienist',
      category: 'Support & Assistants',
      dashboard: 'Hygiene appointment schedules, periodontal charting, and patient preventive plans.',
      agentName: 'Hygiene AI',
      agentFuncs: 'Analyzes hygiene intervals, recommends custom preventive care plans, and schedules recall appointments.'
    },
    receptionist: {
      title: 'Receptionist / Front Desk',
      category: 'Front Office',
      dashboard: 'Appointment calendar, live check-in queue, patient details, and communications portal.',
      agentName: 'Reception AI',
      agentFuncs: 'Automates scheduling, predicts no-shows/cancellations, and handles website patient booking inquiries.'
    },
    finance: {
      title: 'Billing & Finance Staff',
      category: 'Finance & Operations',
      dashboard: 'Invoices, payment logs, insurance claims tracking, and revenue graphs.',
      agentName: 'Finance AI',
      agentFuncs: 'Monitors cash flow, flags billing anomalies/overdue invoices, and automates insurance verification.'
    },
    inventory: {
      title: 'Inventory Manager',
      category: 'Finance & Operations',
      dashboard: 'Stock levels, purchase orders, and equipment maintenance logs.',
      agentName: 'Inventory AI',
      agentFuncs: 'Predicts supply consumption rates and triggers predictive purchase orders for low-stock dental supplies.'
    },
    marketing: {
      title: 'Marketing Coordinator',
      category: 'Finance & Operations',
      dashboard: 'Campaign metrics, patient retention lists, and promotion tools.',
      agentName: 'Marketing AI',
      agentFuncs: 'Automates targeted patient newsletters, recommends custom promotional triggers, and predicts patient churn.'
    },
    sterilization: {
      title: 'Sterilization Tech',
      category: 'Support & Assistants',
      dashboard: 'Autoclave logs, instrument sterilization schedules, and room prep requirements.',
      agentName: 'Sterilization AI',
      agentFuncs: 'Logs sterilization cycles automatically, optimizes instruments turnover speed, and alerts if testing is overdue.'
    },
    labtech: {
      title: 'Lab Technician',
      category: 'Support & Assistants',
      dashboard: 'Lab orders queue, prosthetics inventory, and delivery schedule.',
      agentName: 'Lab AI',
      agentFuncs: 'Optimizes prosthetic manufacturing queue and coordinates delivery timelines with the dentist schedule.'
    },
    itadmin: {
      title: 'IT Admin / SysAdmin',
      category: 'Finance & Operations',
      dashboard: 'Server health dashboard, encryption statuses, access control logs, and backup schedules.',
      agentName: 'IT AI',
      agentFuncs: 'Runs continuous diagnostics, identifies performance anomalies, and flags suspicious login attempts.'
    }
  };

  const patientJourney = [
    {
      title: '1. Online Booking',
      detail: 'Patient schedules an appointment online. The Reception AI analyzes calendar efficiency, predicts the best dentist match, and sends confirmation notifications.'
    },
    {
      title: '2. Check-In',
      detail: 'The patient registers at the front desk. A check-in notification is pushed immediately to the dentist and assistant dashboards, and the AI projects the treatment timeframe.'
    },
    {
      title: '3. Treatment',
      detail: 'The dentist reviews history alongside Clinical AI diagnostic suggestions. The assistant prepares instruments based on Assistant AI predictions. Technicians ensure tools are sterilized and prosthetics are ready.'
    },
    {
      title: '4. Billing & Insurance',
      detail: 'Finance staff processes invoices and files claims. Finance AI inspects the invoice for billing correctness, forecasts cash flow, and handles ledger logs.'
    },
    {
      title: '5. Follow-Up & Marketing',
      detail: 'The patient receives post-care advice via email/SMS. Hygiene AI schedules preventive cleaning, and Marketing AI targets them for engagement to maximize clinic retention.'
    }
  ];

  const aiAgentsList = [
    { name: 'Reception AI', func: 'Handles website inquiries, predicts no-shows, and books calendar spots.', interacts: 'Assistant AI, Clinical AI, Marketing AI' },
    { name: 'Clinical AI', func: 'Suggests diagnostics, reads X-ray records, and drafts SOAP notes.', interacts: 'Finance AI, Reception AI' },
    { name: 'Operations AI', func: 'Optimizes staffing and predicts clinic busy periods.', interacts: 'Assistant AI, Manager dashboards' },
    { name: 'Finance AI', func: 'Claims checking, cash flow predictions, and overdue alerts.', interacts: 'Clinical AI, Reception AI' },
    { name: 'Inventory AI', func: 'Tracks stock levels and automates supply purchasing orders.', interacts: 'Assistant AI, Lab AI' },
    { name: 'Hygiene AI', func: 'Hygiene recalls, follow-up scheduling, and preventive recommendations.', interacts: 'Clinical AI, Marketing AI' },
    { name: 'Marketing AI', func: 'Automates patient newsletters, promos, and engagement cards.', interacts: 'Reception AI, Finance AI, Hygiene AI' },
    { name: 'Lab AI', func: 'Manages prosthetics lab workflow queues.', interacts: 'Clinical AI, Inventory AI' },
    { name: 'IT AI', func: 'Monitors backup tasks, system security, and API integrity.', interacts: 'All staff dashboards' }
  ];



  const differentiators = [
    { title: 'AI-First Orchestration', desc: 'Rather than simple forms, our AI agents run prediction models and communicate to automate cross-role workflows.' },
    { title: 'Franchise-Ready Structure', desc: 'Allows clinic networks to view individual branch reports, manage staffing across locations, and switch locations instantly.' },
    { title: 'Automatic Public Websites', desc: 'Every location gets its own public website pre-integrated with an AI booking chatbot that syncs straight to the SaaS.' },
    { title: 'Role-Specific UI dashboards', desc: 'Personalized widgets and workflows for every member of the dental staff, from sterilization to management.' }
  ];

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBg}></div>
        <div className={styles.container}>
          <AnimateIn className={styles.heroContent}>
            <h1 className={styles.title}>Dental Clinic Tenant</h1>
            <p className={styles.subtitle}>
              An AI-first, multi-location dental software solution running as an isolated sub-tenant under the main Hypoocrates SaaS.
            </p>
            <div className={styles.actions}>
              <Button href="/demo" variant="primary">Request Live Demo</Button>
              <Button href="/contact" variant="secondary">Contact Sales</Button>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* 1. Context: Dental Inside Multi-Clinic SaaS */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Parent SaaS Integration</h2>
            <p className={styles.sectionSubtitle}>
              Hypoocrates hosts various specialized clinic tenants under one shared framework, facilitating easy cross-specialty expansions.
            </p>
          </div>

          <div className={styles.saasGrid}>
            <Card className={styles.saasCard}>
              <h3>Parent SaaS Platform</h3>
              <p>Provides global infrastructure such as authentication, security compliance, billing, and system audits.</p>
              <div className={styles.specialtiesList}>
                {parentSaaSClinics.map((spec, i) => (
                  <span key={i} className={`${styles.pill} ${spec.active ? styles.activePill : ''}`}>
                    {spec.name} {spec.active ? ' (Active Tenant)' : ''}
                  </span>
                ))}
              </div>
            </Card>

            <Card className={styles.saasCard}>
              <h3>Dental Clinic Sub-Tenant</h3>
              <ul className={styles.featureList}>
                <li><strong>Isolated Data Scopes:</strong> Complete segregation of patients, staff, invoicing, and stocks.</li>
                <li><strong>Multi-Location Support:</strong> Supports franchise branches with unified manager overrides.</li>
                <li><strong>Role-Based Access:</strong> Staff accounts are locked to specific physical branch access tokens.</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* 2. Architecture Tree */}
      <section className={`${styles.section} ${styles.altBg}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Multi-Level Architecture</h2>
            <p className={styles.sectionSubtitle}>How clinics, branches, and AI agents are layered within the platform.</p>
          </div>

          <div className={styles.showcaseArchitecture}>

            {/* Tier 1: Franchise Admin */}
            <div className={styles.archTier}>
              <div className={styles.tierTitleBadge}>Tier 1: Unified Franchise Management</div>
              <div className={styles.archGrid}>
                <div className={styles.archShowcaseCard}>
                  <h4>Manager Control Portal</h4>
                  <p>Single login manager override to review clinic settings, staff hiring, and user permissions across all locations.</p>
                </div>
                <div className={styles.archShowcaseCard}>
                  <h4>Consolidated Analytics</h4>
                  <p>Aggregates revenue tracking, procedure logs, active appointments, and inventory checklists across the franchise.</p>
                </div>
                <div className={styles.archShowcaseCard}>
                  <h4>Operations AI</h4>
                  <p>Franchise-wide predictive engine that forecasts scheduling patterns, optimizes staffing, and predicts revenue flows.</p>
                </div>
              </div>
            </div>

            <div className={styles.tierDividerLine}>
              <span className={styles.dividerArrow}>↓</span>
            </div>

            {/* Tier 2: Location Layer */}
            <div className={styles.archTier}>
              <div className={styles.tierTitleBadge}>Tier 2: Isolated Branch Locations</div>
              <div className={styles.archGrid}>

                {/* Branch A */}
                <div className={`${styles.archShowcaseCard} ${styles.branchActiveBorder}`}>
                  <span className={styles.activePillTag}>Location 1 (Branch A)</span>
                  <div className={styles.branchSubGrid}>
                    <div className={styles.branchSubCard}>
                      <h5>Isolated SQL database</h5>
                      <p>Separate client charts, billing records, files, and treatment logs.</p>
                    </div>
                    <div className={styles.branchSubCard}>
                      <h5>Automated branch website</h5>
                      <p>Dedicated public portal pre-integrated with an AI scheduling chatbot.</p>
                    </div>
                  </div>

                  <div className={styles.archSubRowLine}></div>

                  <div className={styles.branchStaffRow}>
                    <span>Dentist Terminal</span>
                    <span>Assistant Terminal</span>
                    <span>Receptionist Terminal</span>
                    <span>Hygienist Terminal</span>
                  </div>
                </div>

                {/* Branch B */}
                <div className={`${styles.archShowcaseCard} ${styles.branchActiveBorder}`}>
                  <span className={styles.activePillTag}>Location 2 (Branch B)</span>
                  <div className={styles.branchSubGrid}>
                    <div className={styles.branchSubCard}>
                      <h5>Isolated SQL database</h5>
                      <p>Complete data isolation guaranteeing legal security and compliance.</p>
                    </div>
                    <div className={styles.branchSubCard}>
                      <h5>Automated branch website</h5>
                      <p>Synced calendar, services, and online patient check-in queues.</p>
                    </div>
                  </div>

                  <div className={styles.archSubRowLine}></div>

                  <div className={styles.branchStaffRow}>
                    <span>Dentist Terminal</span>
                    <span>Assistant Terminal</span>
                    <span>Receptionist Terminal</span>
                    <span>Hygienist Terminal</span>
                  </div>
                </div>

              </div>
            </div>

            <div className={styles.tierDividerLine}>
              <span className={styles.dividerArrow}>↓</span>
            </div>

            {/* Tier 3: Local AI Agents */}
            <div className={styles.archTier}>
              <div className={styles.tierTitleBadge}>Tier 3: Branch-Specific AI Orchestrator</div>
              <div className={styles.agentsShowcaseRow}>
                <div className={styles.agentShowcaseBadge}>
                  <span>Reception AI</span>
                </div>
                <div className={styles.agentShowcaseBadge}>
                  <span>Clinical AI</span>
                </div>
                <div className={styles.agentShowcaseBadge}>
                  <span>Finance AI</span>
                </div>
                <div className={styles.agentShowcaseBadge}>
                  <span>Inventory AI</span>
                </div>
                <div className={styles.agentShowcaseBadge}>
                  <span>Hygiene AI</span>
                </div>
                <div className={styles.agentShowcaseBadge}>
                  <span>Lab AI</span>
                </div>
              </div>
              <p className={styles.archFlowDescription}>
                AI Agents are deployed locally inside each branch. They communicate in real-time via our AI Orchestrator (e.g. Clinical AI suggests dental implants, which triggers Lab AI to check prosthetics and Finance AI to forecast revenue adjustments).
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3 & 4. Staff Roles & Dashboards (Interactive) */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.minimalistHeaderSection}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Staff Dashboards & AI Integration</h2>
              <p className={styles.sectionSubtitle}>
                Select a department and role below to preview their integrated workspace interface and target AI assistants.
              </p>
            </div>

            {/* Category Nav Links */}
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

            {/* Role Nav Pills */}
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

          {/* Dashboard Preview Info (Minimalist Text Card) */}
          <div key={activeRole} className={styles.minimalistCard}>
            <div className={styles.minimalistCardHeader}>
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

      {/* 5. Patient Journey (Interactive Stepper) */}
      <section className={`${styles.section} ${styles.altBg}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Patient Journey Inside Dental Tenant</h2>
            <p className={styles.sectionSubtitle}>
              How the clinical and administrative systems coordinate automatically at every stage.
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

      {/* AI Agents & Interactions */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeaderRow}>
            <div className={styles.sectionHeaderLeft}>
              <h2 className={styles.sectionTitle}>AI Orchestrator & Interactions</h2>
              <p className={styles.sectionSubtitle}>
                The AI Orchestrator is the central hub coordinating separate AI agents in real-time.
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

      {/* Feature Highlights Grid */}
      <section className={`${styles.section} ${styles.altBg}`}>
        <div className={styles.container}>
          <div className={styles.gridThreeCol}>
            <Card className={styles.featureBlock}>
              <h3>Multi-Location Management</h3>
              <ul>
                <li>Single franchise manager login</li>
                <li>Location switcher dropdown to inspect individual branches</li>
                <li>Consolidated branch revenue, bookings, and work performance reports</li>
                <li>Franchise-wide workload and schedule predictions</li>
              </ul>
            </Card>

            <Card className={styles.featureBlock}>
              <h3>Clinic Website Automation</h3>
              <ul>
                <li>Automatic public websites deployed per location</li>
                <li>Pre-built Home, About, Services, Team, and Booking templates</li>
                <li>Pre-integrated AI booking chatbots to handle appointments</li>
                <li>Direct calendar synchronization back to the tenant dashboard</li>
              </ul>
            </Card>

            <Card className={styles.featureBlock}>
              <h3>Workflow Automation</h3>
              <ul>
                <li>Predictive models for no-show and cancellation probability</li>
                <li>AI estimated procedure durations based on history</li>
                <li>Automated cross-role notifications (Reception → Assistant → Dentist → Finance)</li>
                <li>Automated supply inventory consumption forecasts</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Differentiators */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Key Differentiators</h2>
            <p className={styles.sectionSubtitle}>Why clinics choose the Hypoocrates AI-first dental SaaS model.</p>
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
