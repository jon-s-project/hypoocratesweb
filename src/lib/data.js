export const clinicData = {
  'dental': {
    title: 'Dental Clinics',
    heroSubtitle: 'Multi-location franchise tenant under a parent SaaS with isolated data, role-specific dashboards, and a dedicated AI agent orchestrator.',
    benefits: [
      'Multi-Location Franchise Structure (Single manager login, branch isolation, unified reports)',
      '10+ Role-Specific Dashboards (Clinic Manager, Dentist, Assistant, Hygienist, Receptionist, Finance, etc.)',
      'Orchestrated AI Agents (Reception AI, Clinical AI, Operations AI, Finance AI, Inventory AI, etc. communicating in real-time)',
      'Automated Public Websites per location with integrated AI booking chatbots',
      'Workflow Automation (Predicts no-shows, procedure durations, and inventory consumption)',
      'Multi-Specialty Ready (Shared authentication to easily expand into Dermatology, Physiotherapy, etc.)'
    ],
    dashboardImageUrl: '/images/dental-dash.png',
  },
  'dermatology': {
    title: 'Dermatology Clinics',
    heroSubtitle: 'Photo comparisons and simple skin analysis.',
    benefits: [
      'Track photo progress side-by-side',
      'Get AI-powered skin reports',
      'Manage product and treatment inventory'
    ],
    dashboardImageUrl: '/images/derm-dash.png',
  },
  'plastic-surgery': {
    title: 'Plastic Surgery',
    heroSubtitle: 'Organize operating schedules and high-priority patient relationships.',
    benefits: [
      'Manage surgical schedules',
      'Build relationships with patient CRM tools',
      'Checklists for pre-op and post-op care'
    ],
    dashboardImageUrl: '/images/plastic-dash.png',
  },
  'ent': {
    title: 'ENT Clinics',
    heroSubtitle: 'Hearing tests and fast medical notes.',
    benefits: [
      'Review hearing test charts instantly',
      'Quick access to health history',
      'Speak and let AI type your notes'
    ],
    dashboardImageUrl: '/images/ent-dash.png',
  },
  'nutrition': {
    title: 'Nutrition Clinics',
    heroSubtitle: 'Plan diets and track patient food logs.',
    benefits: [
      'Build custom meal plans',
      'Connect with Apple Health and fitness trackers',
      'Track patient progress and goals'
    ],
    dashboardImageUrl: '/images/nutrition-dash.png',
  },
  'physiotherapy': {
    title: 'Physiotherapy',
    heroSubtitle: 'Manage home exercises and track physical recovery.',
    benefits: [
      'Track range of motion visually',
      'Monitor patient pain levels',
      'Send workouts directly to patients'
    ],
    dashboardImageUrl: '/images/physio-dash.png',
  },
  'eye-center': {
    title: 'Eye Centers',
    heroSubtitle: 'Record vision exams and track optical stocks.',
    benefits: [
      'Store visual exam records',
      'Determine lens prescriptions',
      'Track stock for glasses and contact lenses'
    ],
    dashboardImageUrl: '/images/eye-dash.png',
  }
};

export const workflowSteps = [
  {
    title: "Patient books appointment",
    description: "Self-service booking via custom mobile or web portal."
  },
  {
    title: "System assigns clinic & doctor",
    description: "Smart routing based on availability and specialty."
  },
  {
    title: "AI prepares patient file",
    description: "Prior records and intake forms are summarized."
  },
  {
    title: "Doctor reviews medical data",
    description: "Instant access to a clean, timeline-based history."
  },
  {
    title: "Treatment is completed",
    description: "AI drafts the clinical notes based on short audio dictation."
  },
  {
    title: "System updates analytics",
    description: "Billing is automated and dashboard metrics reflect new data."
  }
];
