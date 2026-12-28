// Team as listed on glbcri.org/OurTeam.php (read 31 Oct 2026).
// Add photo (/public/images/team/<file>), email and LinkedIn for each person.
// `handles` = what founders should contact this person about (shown as the button under their photo on Home).
// From GLBCRI_Leadership_and_Team-v3.xlsx (17 Dec 2026).
export const leadership = [
  { name: 'Mr. Pankaj Agarwal', role: 'Vice Chairman, GL Bajaj Group, and Director, GLBCRI', photo: '/images/glbcri/team-pankaj-agarwal.jpg' },
  { name: 'Dr. S.P. Mishra', role: 'Advisor (Incubation and social entrepreneurship)', photo: '/images/glbcri/team-sp-mishra.jpg' },
]

// Core team. `handles` is the topic shown on each person's "Ask about" contact button.
export const team = [
  { name: 'Mr. Abhishek Pratap Gautam', role: 'Program Manager', handles: 'Startup India', topic: 'Startup India', email: '', photo: '/images/glbcri/team-abhishek.jpg', linkedin: '' },
  { name: 'Mr. Akash Deep', role: 'Manager (IPR & E-Cell in-charge)', handles: 'IPR & E-Cell', topic: 'IPR & E-Cell', email: '', photo: '/images/glbcri/team-akash.jpg', linkedin: '' },
  // The sheet lists "Ms. Ashutosh Kumar"; names are shown without titles on the site.
  { name: 'Ashutosh Kumar', role: 'Assistant Manager', handles: 'Events', topic: 'Events', email: '', photo: '/images/glbcri/team-ashutosh.jpg', linkedin: '' },
  { name: 'Mr. Love Kumar Sharma', role: 'Professional Assistant', handles: 'General enquiries', topic: 'General enquiry', email: 'oa.glbcri@glbitm.ac.in', photo: '/images/glbcri/team-love.jpg', linkedin: '' },
]

export let contactPerson = team[0]

// Used by lib/cms.js: swaps in the team saved in the admin panel.
export function setTeam(people) {
  const shown = people.filter((m) => m.published !== false)
  leadership.splice(0, leadership.length, ...shown.filter((m) => m.group === 'leadership'))
  team.splice(0, team.length, ...shown.filter((m) => m.group !== 'leadership'))
  contactPerson = team[0] || leadership[0] || contactPerson
}

// Lab copy is rewritten: on the current site the IDEA Lab text repeats the NVIDIA Lab text.
export const facilities = [
  { name: 'NVIDIA AI Lab', image: '/images/glbcri/lab-nvidia.jpg', body: 'GPU computing for AI and machine learning research, training and product work.', icon: 'chip' },
  { name: 'EVM Centre of Excellence', image: '/images/glbcri/lab-ev.jpg', body: '“The World of EV” — an electric vehicle R&D centre on campus, set up with alumnus Alok Tripathi.', icon: 'bolt' },
  { name: 'IDEA Lab', image: '/images/glbcri/lab-idea.jpg', body: 'A prototyping space for building and testing hardware.', icon: 'lab', confirm: true },
  { name: 'iOS Lab', image: '/images/glbcri/lab-ios.jpg', body: 'A dedicated Apple development lab for app builders.', icon: 'phone', confirm: true },
  { name: 'Co-working space', image: '/images/glbcri/coworking.jpg', body: 'Office space, co-working areas and meeting rooms for incubated teams.', icon: 'desk' },
]

export const fundingRoutes = [
  { name: 'DST NIDHI PRAYAS prototype grant', amount: 'Up to ₹10 lakh', for: 'Individual innovators or early startups turning a science/tech idea into a physical prototype within 18 months.', cta: { label: 'Check eligibility', to: '/funding#prayas' }, highlight: true },
  { name: 'UP Startup Policy 2026 (Start in UP)', amount: 'Up to ₹15 lakh seed', for: 'Sustenance allowance, a prototype grant and seed capital for DPIIT and Startin UP registered startups.', cta: { label: 'See the incentives', to: '/funding#up-policy' } },
  { name: 'MSME Idea Hackathon', amount: 'Up to ₹15 lakh', for: 'GLBCRI is a host institute. Ideas in renewable energy, automotive, Industry 4.0, robotics and frontier tech.', cta: { label: 'See events', to: '/events' } },
  { name: 'Investor connects', amount: 'Equity rounds', for: 'Connections with angel investors, VCs and corporate partners through demo days and networking meets.', cta: { label: 'Explore Acceleration', to: '/programs#acceleration' } },
]

// From glbcri.org/Nidhi-Prayas.php — summarised.
export const prayas = {
  eligible: [
    'Indian citizen, 18 or older',
    'An individual innovator, or a co-founder of a startup under 7 years old',
    'Startup turnover has never exceeded ₹25 lakh in a year',
    'A technology or science-based idea that becomes a physical prototype',
    'Prototype can be completed within 18 months',
    'Not funded by another agency for this prototype',
  ],
  notEligible: ['Pure software, app-based, e-commerce or service ideas', 'Products already past the prototype stage', 'Funding research or student internships'],
  priority: ['Manufacturing', 'Agriculture', 'Healthcare', 'Clean-tech', 'Energy', 'Water', 'IoT'],
  preference: ['Women innovators', 'Young innovators', 'Bootstrapped or co-invested', 'Clear roadmap to commercialisation'],
}

// UP Startup Policy 2026 (approved July 2026, replaces the 2020 policy). Amounts checked on 28 Dec 2026.
export const upPolicySource = 'https://invest.up.gov.in/up-startup-policy-2026/'
export const upPolicy = [
  { name: 'Sustenance allowance', amount: '₹20,000 / month', note: 'For up to two years, until the prototype stage' },
  { name: 'Prototype grant', amount: 'Up to ₹10 lakh', note: 'One time: 70% upfront, 30% on reimbursement' },
  { name: 'Seed capital', amount: 'Up to ₹15 lakh', note: 'In two tranches, the second tied to milestones' },
  { name: 'Matching grant', amount: 'Up to ₹5 crore', note: '50% of funds raised, for raises of ₹2 crore or more' },
  { name: 'Event participation', amount: '₹50k / ₹2 L', note: 'Half the cost back, up to this limit, for national / international events' },
]
export const upPolicyBonus = '50% extra on seed capital and prototype grants for startups led by women, EWS, divyangjan or transgender founders (51%+ shareholding), based in Purvanchal or Bundelkhand, or working in agri-tech, sustainability, renewable energy and similar areas.'

// Prayasee cohorts (DST NIDHI PRAYAS grantees) from glbcri.org/Prayasee-2022-23.php and Prayasee-2023-24.php.
export const prayasees = [
  {
    id: 'prayasee-2022-23',
    year: '2022–23',
    rows: [
      ['Shakti Wearables', 'Srishti Sharma', 'PR004'],
      ['Blendmest Technologies Pvt Ltd', 'Shivam Rajput', 'PR006'],
      ['Automated Solar Panel Cleaning Robot', 'Naveen Kumar', 'PR001'],
      ['Ezinore Pvt Ltd', 'Nirmal Kumar Yadav', 'PR002'],
      ['Ayurveda based Stress Management Device', 'Rajni Khanna', 'PR003'],
      ['A Comprehensive Automatic Monitoring', 'Devendra Singh', 'PR005'],
      ['Chalbo India', 'Amit Patel', 'PR007'],
      ['Dentishield Pro', 'Malvika Upadhya', 'PR008'],
    ].map(([project, founder, n]) => ({ project, founder, id: `2022PC55/2022-2023/${n}` })),
  },
  {
    id: 'prayasee-2023-24',
    year: '2023–24',
    rows: [
      ['Ehydra', 'Harsh Ramesh Mourya', 'PR001'],
      ['Eulerian Bots Pvt Ltd', 'Praveen Kumar Pandey', 'PR002'],
      ['Adflix', 'Anannya Sharma', 'PR003'],
      ['Exo-Arm', 'Jhilmil Agarwal', 'PR004'],
      ['Windolar', 'Himanshu Rajput', 'PR005'],
      ['Micro Retail Smart Cart', 'Ayush Mishra', 'PR006'],
      ['Flowguard', 'Sandhya Srivastava', 'PR007'],
      ['GAIA SPACE Private Limited', 'Sachin Srivastava', 'PR008'],
    ].map(([project, founder, n]) => ({ project, founder, id: `2022PC55/2024-2025/${n}` })),
  },
]
