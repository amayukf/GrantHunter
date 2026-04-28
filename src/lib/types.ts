export interface Profile {
  orgName: string
  orgType: 'Startup' | 'NGO' | 'Research Lab' | 'Social Enterprise' | ''
  sector: 'AgriTech' | 'HealthTech' | 'EdTech' | 'CleanEnergy' | 'Other' | ''
  country: string
  teamSize: '1-5' | '6-20' | '20+' | ''
  stage: 'Idea' | 'Seed' | 'Growth' | 'Established' | ''
  mission: string
}

export interface ApplicationOutline {
  problemStatement: string
  proposedSolution: string
  ourApproach: string
  teamQualifications: string
  budgetOverview: string
  expectedImpact: string
}

export interface Grant {
  id: number
  grantName: string
  funder: string
  matchScore: number
  matchReason: string
  awardRange: string
  deadline: string
  daysLeft: number
  eligibility: string
  applicationOutline: ApplicationOutline
  url: string
}

export interface HuntResponse {
  grants: Grant[]
}

export const FALLBACK_GRANTS: Grant[] = [
  {
    id: 1,
    grantName: "Feed the Future Innovation Lab",
    funder: "USAID",
    matchScore: 92,
    matchReason: "Your AgriTech focus and mission to help smallholder farmers directly aligns with USAID's Feed the Future initiative...",
    awardRange: "$150,000 - $300,000",
    deadline: "May 15, 2026",
    daysLeft: 18,
    eligibility: "Open to startups, NGOs, and research institutions...",
    applicationOutline: {
      problemStatement: "Smallholder farmers in Ethiopia face critical challenges...",
      proposedSolution: "We propose deploying our solar-powered micro-irrigation systems...",
      ourApproach: "Phase 1 involves pilot deployment in 50 communities...",
      teamQualifications: "Our team includes agricultural engineers with 15+ years experience...",
      budgetOverview: "Equipment & Hardware: $120,000\nTraining & Capacity Building: $45,000...",
      expectedImpact: "Direct beneficiaries: 2,500 smallholder farmers..."
    },
    url: "https://www.usaid.gov/feed-the-future"
  }
]
