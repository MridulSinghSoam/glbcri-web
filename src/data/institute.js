// ---------------------------------------------------------------------------
// About + IIC & E-Cell pages, taken from the old glbcri.org pages (read 6 Dec 2026):
// vision-mission.php, Directors.php, Mou.php, About-IIC.php, Achievements.php,
// Faculty-Members.php, Student-Members.php, Innovation-Ambassadors.php, Yukti.php,
// Submit-IIC-Report.php, E-cell.php, Udyami-Cell.php, udyami-cell-events.php.
// Photos are bundled in public/images/glbcri/institute/ (re-encoded as WebP).
// ---------------------------------------------------------------------------

const img = (name) => `/images/glbcri/institute/${name}.webp`

/* ───────────── About ───────────── */

export const vision =
  'To be a self-sustained and cater the needs of young entrepreneurs and startups with innovative ideas related to national/international importance and societal needs.'

export const mission = [
  'To create an entrepreneurial ecosystem within the institute.',
  'To develop a support mechanism with appropriate infrastructure that can enable students and faculty to innovate and prototype their innovation.',
  'Getting support from Government, industry and academic institutions.',
  'To encourage setting up new business incubators in the campus.',
  'To consistently provide empowering system to start-ups, through providing training and skill development, networking, capacity building, access to knowledge & support services, etc.',
  'To provide suitable infrastructural support for the establishment of start-ups and their rapid growth.',
]

export const policies = [
  'To develop Job Creators.',
  'To develop state of the art infrastructure facilities with industry collaboration and Govt. support.',
  'Encourage students to take up visits to Industries, rural places and hospitals.',
  'To inculcate a culture of innovation driven entrepreneurship through student projects and motivate, empower women to become entrepreneurs.',
  'To respond effectively to the emerging challenges and opportunities both at all levels relating to SMEs (Small and medium-sized enterprises) and micro-enterprises.',
  'To organize webinars, seminars, and workshops short-term courses and design ideation contests to facilitate students to become innovators and entrepreneurs.',
  'To ensure the availability of in-house developed facilities & technologies to others at a reasonable cost.',
]

// "Startup Expo" photo strip shown on the old About pages.
export const expoPhotos = ['2', '3', '4', '5', '6', '7', '8', '9', '10'].map((n) => ({
  src: img(`event-startupexpo-${n}`),
  caption: 'Startup Expo at GLBCRI',
}))

export const directors = [
  { name: 'Shri Pankaj Agarwal', role: 'Director' },
  { name: 'Smt. Anshu Agrawal', role: 'Director' },
]

// Dates are DD-MM-YYYY on the old site; stored as ISO here.
export const mous = [
  { partner: 'Zoho Corporation Private Limited', signed: '2025-01-27', validTill: '2026-01-27', category: 'Corporate/Industry Association' },
  { partner: 'VIVIDH Packaging Industry', signed: '2023-02-17', validTill: '2025-02-17', category: 'Corporate/Industry Association' },
  { partner: 'AY Ventures', signed: '2023-09-05', validTill: '2026-09-05', category: 'IPR Law Firms/Startup' },
  { partner: 'REC Advance Incubation center for startups and entrepreneurship', signed: '2023-09-22', validTill: '2028-09-21', category: 'Incubation Unit' },
  { partner: 'Navachar Incubation Foundation, FoAP', signed: '2023-09-22', validTill: '2028-09-21', category: 'Incubation Unit' },
  { partner: 'EVM Private Limited', signed: '2023-02-25', validTill: '2026-02-24', category: 'Corporate/Industry Association' },
  { partner: 'Navotthan Startup Foundation', signed: '2023-09-22', validTill: '2028-09-21', category: 'Incubation Unit' },
  { partner: 'Nebulex Def Tech Foundation, UP', signed: '2023-09-22', validTill: '2028-09-21', category: 'Corporate/Industry Association' },
  { partner: 'Centre for Development of Advance Computing (C-DAC)', signed: '2023-10-06', validTill: '2024-10-05', category: 'Govt. Agency (Central)' },
]

/* ───────────── IIC ───────────── */

export const iic = {
  id: 'IC21810213',
  established: '2018–19',
  about:
    'At GLBITM, Institution’s Innovation Council (IIC) having Id No. IC21810213 is established in 2018-19 as per the guidelines of MIC (Ministry of Education, Innovation Cell). This council organizes the activities based on Innovation and Entrepreneurship throughout the year. IIC @ GLBITM is maintaining its top performer institute position for conducting the quality events in the last five years. IIC @ GLBITM is receiving a full star performance rating in the year since past four years and also became the top performer for conducting a good number of activities. IIC is also selected as mentor institute for three schools under IIC’s Atal Tinkering Labs (ATL) Scheme in 2022-23 and 2023-24. Recently, IIC @ GLBITM is selected as a Mentor institution for the Mentor-Mentee Program of IIC, MIC.',
  highlights: [
    { value: '4★', label: 'IIC rating, highest in India (2023–24)' },
    { value: '3', label: 'Schools mentored under ATL' },
    { value: '2018', label: 'Council established' },
  ],
  poster: img('iic-achievements2023'),
}

const li = (slug) => `https://www.linkedin.com/posts/gl-bajaj-center-for-research-and-incubation_${slug}`

export const achievements = [
  {
    title: 'Human Capital Enhancement for an AI-Ready Workforce',
    date: '30 January 2026',
    body: 'The session titled “Human Capital Enhancement for an AI-Ready Workforce” was conducted as part of the AI for Atmanirbhar Bharat: HEI Pre-Summit Engagement to sensitize participants to the growing importance of Artificial Intelligence in nation-building. The session was delivered by Mr. Aditya Tripathi, Founder of Iklavya India Tech Private Limited, who shared valuable insights on the evolving role of AI in shaping the future workforce.',
    photos: [img('projects-300126-1'), img('projects-300126-2')],
  },
  {
    title: 'Smart India Hackathon 2025',
    date: '12 December 2025',
    body: 'G. L. Bajaj Institute of Technology and Management (GLBITM), Greater Noida, was honored to serve as a Nodal Centre for the Smart India Hackathon 2025 – Hardware Edition. The event was successfully conducted from 8th December to 12th December 2025, hosting teams from across the country working on socially impactful hardware-based problem statements. Teams represented institutions from 09 states including Tamil Nadu, Karnataka, Maharashtra, Chhattisgarh, Puducherry, Uttar Pradesh, Madhya Pradesh, Rajasthan, West Bengal, and other states, reflecting pan-India participation.',
    facts: [['Teams', '26'], ['Participants', '156 (97 male, 59 female)'], ['Mentors', '22 (17 male, 5 female)'], ['Evaluators / jury', '15 + 2 design mentors']],
    photos: [img('projects-sih2025-1'), img('projects-sih2025-2'), img('projects-sih2025-3')],
  },
  {
    title: 'India International Trade Fair (IITF) 2025',
    date: 'November 2025',
    body: 'Some of our most promising startups showcased their innovations in the Uttar Pradesh Startup Zone at the India International Trade Fair (IITF) 2025 at Pragati Maidan, New Delhi. The platform gave founders exposure to national and international audiences, a direct connect with investors, industry experts and policymakers, and visibility across diverse sectors and markets. Each selected startup got a 3-day exhibition slot to present its innovations to a global audience.',
    photos: [img('projects-iitf2025-121225')],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7405573704258088960',
  },
  {
    title: 'Sustainability Awards 2025',
    date: '12 November 2025',
    body: 'Zielony was honoured with the Global Sustainability Award 2025 (SDG 3 – GOLD) at the Global Sustainability Awards 2025. The recognition celebrates its commitment to promoting good health, clean air and a sustainable future through its innovative liquid-based technology.',
    photos: [img('projects-award2025')],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7392490680280985600',
  },
  {
    title: 'Innovation Conclave (ESTIC) 2025',
    date: '5 November 2025',
    body: 'Startups of GL Bajaj Center for Research and Incubation participated in the Emerging Science, Technology, and Innovation Conclave (ESTIC) 2025. Our incubatee SriJeevanam presented her product to Hon’ble Minister Dr Jitendra Singh Ji and explained it to him.',
    photos: [img('projects-estic2025')],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7391745334110171136',
  },
  {
    title: 'MSME Winner 2024–25',
    date: '2024–25',
    body: 'Cube Sanchar – A Cost-Effective Satellite Network for Continuous Space Communication.',
    facts: [['Innovation ID', 'IDEAUP021820'], ['Grant', '₹15 lakh'], ['Name', 'Pawan Kumar']],
    photos: [img('event-pawankumar')],
  },
  {
    title: 'GLBCRI × GitHub for Startups',
    date: '29 September 2025',
    body: 'GL Bajaj Center for Research and Incubation (GLBCRI) has partnered with GitHub for Startups to provide incubated founders access to world-class developer tools. Startups will receive 20 free GitHub Enterprise seats for the first year and a 50% discount in the second year, along with training resources, best practices, and technical support.',
    photos: [img('event-githubforstartups2025')],
    link: li('glbcri-x-github-for-startups-were-thrilled-activity-7344322338978480128-sfkx'),
  },
  {
    title: 'GLBCRI × Zoho for Startups',
    date: '2025',
    body: 'GLBCRI has signed an MoU with Zoho for Startups to provide incubated founders with Zoho’s startup credit program, platform access, and personalized onboarding — tools for CRM, marketing, finance, collaboration and operations, without upfront costs.',
    photos: [img('event-zohostartups2025')],
    link: li('exciting-news-from-glbcri-were-delighted-activity-7343517166236815362-PkaV'),
  },
  {
    title: 'Press news: Times of India',
    date: '30 May 2025',
    body: 'GL Bajaj Center for Research and Incubation (GLBCRI) and its startups, under the leadership of GL Bajaj Institute of Technology and Management, Greater Noida, reaffirm their commitment to continued growth and support for innovation.',
    photos: [img('event-press30052025')],
    link: li('congratulations-team-gl-bajaj-center-for-activity-7334154977105350656-7X6e'),
  },
  {
    title: 'iPanelKlean wins TiE50 Global Startups Award 2025 at Silicon Valley',
    date: '2025',
    body: 'GLBCRI incubated startup iPanelKlean won the TiE50 Global Startups Award 2025 in Silicon Valley for its waterless solar panel cleaning technology. Led by founder Sachin Jain, the achievement marks a major step toward sustainable energy solutions.',
    photos: [img('event-ipanelklean2025')],
    link: li('glbcri-ipanelklean-tie50winner-activity-7324646900555546625-k8B5'),
  },
  {
    title: 'Youth Buzz wins first prize at OCPARVR 3.0',
    date: '2025',
    body: 'GLBCRI-incubated startup Youth Buzz secured first prize at OCPARVR 3.0, an AR/VR-focused event organized by IIT Bhubaneswar Research and Entrepreneurs, supported by STPI, the Odisha Government, Startup Odisha and the Ministry of Electronics and Information Technology.',
    photos: [img('event-youthbuzz2025')],
    link: li('ocparvr-activity-7300010344616235011-55Xf'),
  },
  {
    title: 'GLBITM’s IIC earns four-star rating — highest in India',
    date: '16 January 2025',
    body: 'The Institution Innovation Council (IIC) of GL Bajaj Institute of Technology and Management was awarded a four-star rating by the Ministry of Education’s Innovation Cell (MIC) and AICTE — the highest rating awarded to any college in India for the academic year 2023–24. With 90 startups incubated, GLBITM continues to strengthen its innovation ecosystem, supported by the Department of Science, Technology and Innovation, Startup India, Start in UP, and SINE IIT Bombay.',
    photos: [img('event-iic-certificate2025')],
  },
  {
    title: 'GLBCRI signs MoU with R.D. Engineering Group',
    date: 'January 2025',
    body: 'GLBCRI signed a Memorandum of Understanding with R.D. Engineering Group, Udyog Kendra, Greater Noida, to give innovators hands-on experience with industry-ready products, strengthening the bridge between academia and industry.',
    photos: [img('event-engineering-mou-2025')],
    link: li('glbcri-is-delighted-to-announce-the-signing-activity-7288519640715075584-LAaS'),
  },
  {
    title: 'TruckSuvidha wins Logistics Technology Award at LEAPS 2024',
    date: '16 September 2024',
    body: 'TruckSuvidha, an incubatee of GLBCRI, received the Logistics Technology Award at the LEAPS 2024 Awards during the release of the “Logistics Ease Across Different States (LEADS) 2024” report, recognising its work in Green Logistics, AI and Workforce Inclusivity. The award is supported by the Department for Promotion of Industry and Internal Trade.',
    photos: [img('event-trucksuvidha2024')],
    link: li('heartiest-congratulations-to-trucksuvidha-activity-7286295443976699905-o5C4'),
  },
  {
    title: 'GLBCRI startup shines at Bengaluru Tech Summit 2024',
    date: 'November 2024',
    body: 'Dream Provider Pvt. Ltd., an incubated startup at GLBCRI, showcased the Provider App – India’s 1st Marketplace for Students – at #BTS2024. The booth drew professionals, students and international delegates.',
    photos: [1, 2, 3, 4, 5].map((n) => img(`event-bts2024-${n}`)),
    link: li('bts2024-glbcri-bengalurutechsummit-activity-7267867465445974016-UVQZ'),
  },
  {
    title: 'Youth Buzz wins award at ELETS Uttar Pradesh Summit 2024',
    date: '14 November 2024',
    body: 'Youth Buzz Private Limited received an award at the elets Uttar Pradesh Summit 2024 in Lucknow, under the Startin UP initiative of Uttar Pradesh Electronics Corporation Limited.',
    photos: [img('event-elets2024-1'), img('event-elets2024-2')],
    link: li('exciting-news-we-are-thrilled-to-share-activity-7264206541061304320-vswH'),
  },
  {
    title: 'Winners of Smart India Hackathon 2023',
    date: '16 September 2023',
    body: 'Senior Software Edition — organised by the Ministry of Education (Govt. of India) & AICTE.',
    photos: [],
    link: li('activity-7143504505341423616-LlTH'),
  },
  {
    title: 'GLBITM achieves 4-star IIC rating for the third consecutive year',
    date: 'September 2023',
    body: 'GL Bajaj Institute of Technology & Management (GLBITM) received a 4-Star rating from the Institution’s Innovation Council (IIC), Ministry of Education, Government of India, in the 2023 ratings — the third consecutive year at the highest rating.',
    photos: [img('event-iicrating2023')],
    link: li('glbajaj-glbitm-institutionsinnovationcouncil-activity-7131553890486861824-ROhk'),
  },
  {
    title: 'Champions of KAVACH 2023 honoured for innovation in cybersecurity',
    date: 'August 2023',
    body: 'The winners of KAVACH 2023 were recognised for their dedication, innovation and vision in cybersecurity and technology.',
    photos: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => img(`event-kavach2023-${n}`)),
  },
]

export const facultyMembers = {
  session: '2025–26',
  rows: [
    ['Prof. (Dr.) Preeti Bajaj', 'Director', 'President'],
    ['Dr. Purnendu Shekhar Pandey', 'Teaching', 'Vice President'],
    ['Dr. Rajesh P. Verma', 'Associate Dean IQAC', 'NIRF Coordinator'],
    ['Dr. Rohit Sharma', 'Dean R&D', 'Dean R&D'],
    ['Ms. Deepti Dohare', 'Teaching', 'Convener, Startup Activity Coordinator'],
    ['Dr. Nagendra Kumar', 'Teaching', 'Innovation Activity Coordinator'],
    ['Dr. Bramha Nand Agrawal', 'Teaching', 'Internship Activity Coordinator'],
    ['Mr. Akash Deep', 'Teaching', 'Social Media Coordinator'],
    ['Dr. Himanshu Nandanwar', 'Teaching', 'IPR Activity Coordinator'],
    ...['Mr. Arun Kashyap', 'Mr. Amit Kumar Himanshu', 'Ms. Shivani Singh', 'Ms. Mani Shivhare', 'Ms. Yasha Istwal', 'Ms. Sonal Gandhi', 'Mr. Harshit Thakur', 'Dr. Krishanu Kundu', 'Dr. Mohan Singh', 'Dr. Priyanka Datta', 'Mr. Sandeep Kumar Singh', 'Mr. Chandra Shekhar Ram', 'Dr. Ambuj Saxena', 'Dr. Nivedita Singh', 'Ms. Shaivya Dixit', 'Ms. Deepkiran Munjal', 'Dr. Gunjan Verma'].map((n) => [n, 'Teaching', 'Member']),
  ].map(([name, type, role]) => ({ name, type, role })),
}

export const studentMembers = {
  session: '2025–26',
  rows: [
    ['Prince', 'CSE-AI', 2], ['Rajveer Singh', 'CSE-AI', 2], ['Kumar Aditya', 'CSE-AIML', 3], ['Himanshu Rai', 'CSE-AIML', 3],
    ['Neha Yadav', 'CSE-AIML', 3], ['Himanshu Singh', 'CSE-AIML', 2], ['Aditya Kumar Kushwaha', 'CSE-AIML', 2], ['Harshita Bhatia', 'CSE-DS', 2],
    ['Ayush Tiwari', 'CSE-DS', 2], ['Ujjwal Kumar', 'CSE-DS', 2], ['Vansh Gupta', 'CSE-IT', 3], ['Shivanshu Singh', 'CSE-IT', 2],
    ['Ekta Singh', 'CSE-IT', 2], ['Hardhvardhan', 'CSE', 2], ['Srishti Sharma', 'CSE', 2], ['Shubhangi Gaur', 'ECE', 2],
    ['Bhavesh Verma', 'ECE', 2], ['Ambuja Singh', 'EEE', 2], ['Divye Thakur', 'EEE', 2], ['Mohit Sharma', 'ME', 3],
    ['Asad Hadi Mohammed Aslam', 'ME', 3], ['Harshit Sharma', 'ME', 2], ['Ashutosh Singh', 'MBA', 1], ['Piyush Bajpai', 'MBA', 1],
    ['Uday Pathak', 'MCA', 1], ['Astha Beniwal', 'MCA', 1],
  ].map(([name, dept, year]) => ({ name, dept, year })),
}

export const ambassadors = {
  faculty: ['Dr. Shradha Gupta', 'Dr. Nagendra Kumar', 'Dr. Priyanka Datta', 'Dr. Nivedita Singh', 'Ms. Deepkiran', 'Dr. Purnendu Shekhar Pandey', 'Ms. Deepti Dohare', 'Dr. Krishanu Kundu', 'Mr. Akash Deep', 'Dr. Gunjan Verma', 'Dr. Divya Mishra', 'Mr. Mahesh Pandey', 'Ms. Mani Shivhare', 'Ms. Monika Chauhan', 'Mr. Pawan Kumar Singh', 'Ms. Rajani Singh', 'Dr. Soumya Parida', 'Dr. Sunny Prakash', 'Ms. Yasha Istwal', 'Mr. Sandeep Kumar Singh', 'Mr. Chandra Shekhar Ram', 'Mr. Rohit Sahu', 'Dr. R.P. Ojha', 'Mr. Prince Pal Singh', 'Ms. Prity Rani', 'Dr. Nagendra Kumar Maurya', 'Dr. Amrita Rai', 'Mr. Ankur Srivastva', 'Ms. Anubhi Bansal', 'Ms. Jyoti Raj Singh', 'Mr. Arun Kashyap', 'Mr. Nilotpal Pathak', 'Mr. Avdhesh Tyagi', 'Dr. Astha Sharma', 'Dr. Azhar Shadab', 'Mr. Birendra Kumar Saraswat', 'Mr. Amit Kumar Himanshu', 'Mr. Abhist Kumar', 'Dr. Shaivya Dixit'],
  students: ['Arun Bhardwaj', 'Aditi Raj', 'Bhoomika Gupta', 'Neha Yadav', 'Kumar Aditya', 'Himanshu Rai', 'Rishabh Raghav', 'Ayaz Ali Rana'],
}

export const yukti = {
  about:
    'YUKTI – National Innovation Repository (NIR) is an initiative of the Ministry of Education (MoE), Government of India, implemented by MoE’s Innovation Cell and AICTE. It builds a repository of ideas, innovations and startups developed in academic institutions, and helps institutions systematically foster the innovation & entrepreneurship culture by managing and nurturing these innovations with one-to-one mentorship, grant assistance, referral and linkage with incubation units, and connections to Angel/Venture Capital investor networks and knowledge agencies.',
  url: 'https://yukti.mic.gov.in/',
  winner: {
    title: 'YUKTI Innovation Challenge 2023–2024 winner',
    facts: [['Innovation ID', 'IR2022-768939'], ['Grant', '₹4 lakh'], ['Name', 'Mr. Pawan Kumar'], ['Idea title', 'Air purifier & conditioner based on liquid mechanism']],
  },
}

// Options from the old Submit-IIC-Report.php form.
export const iicReportOptions = {
  departments: ['CSE', 'CSE-AI', 'CS-DS', 'AIML', 'ECE', 'EEE', 'IT', 'ME', 'MBA', 'MCA'],
  categories: ['Calendar Activity', 'Celebration Activity', 'Self-Driven Activity'],
  programTypes: [
    'Level 1-Expert Talk', 'Level 1-Exposure Visit', 'Level 1-Mentoring Session', 'Level 1-Exhibition',
    'Level 2-Conference', 'Level 2-Exposure Visit', 'Level 2-Seminar', 'Level 2-Workshop', 'Level 2-Competition',
    'Level 3-Bootcamp', 'Level 3-Competition/Hackathon', 'Level 3-Demo Day', 'Level 3-Exhibition', 'Level 3-Workshop', 'Level 3-Exposure Visit',
    'Level 4-Challenges', 'Level 4-Competition/Hackathon', 'Level 4-Techfest', 'Level 4-Bootcamp', 'Level 4-Workshop', 'Level 4-Exhibition/Demo Day',
  ],
  themes: ['IPR & Technology Transfer', 'Innovation & Design Thinking', 'Entrepreneurship & Startup', 'Pre-Incubation & Incubation Management'],
  levels: ['Level 1 (2 hrs – 4 hrs)', 'Level 2 (5 hrs – 8 hrs)', 'Level 3 (9 hrs – 18 hrs)', 'Level 4 (More than 18 hrs)'],
  modes: ['Offline', 'Online', 'Hybrid'],
}

/* ───────────── E-Cell & Udyami Cell ───────────── */

export const ecell = {
  poster: img('glbcri-ecell-poster23'),
  registerUrl: 'https://forms.gle/p5rD2k1re2u4uZ29A',
  events: [
    {
      title: 'Dev-ON Hackathon',
      date: '18 December 2023',
      body: 'Judges: Manan Bedi (Business Analyst at Paytm), Vanshika Garg (Business Developer at Fractal) and Ayon Roy (Data Scientist at NIQ).',
      photos: [],
    },
    {
      title: 'E-SUMMIT’23',
      date: '20 April 2023',
      body: 'E-Summit ’23 aimed to provide a platform for enthusiasts, fostering entrepreneurial spirit and technological innovation. Hosted by E-CELL, GLBITM, in collaboration with The Entrepreneur Board of the College of Vocational Studies, Delhi University, with sessions by speakers and panelists.',
      photos: [],
    },
    {
      title: 'Entrepreneurship Awareness Camp',
      date: '6 February 2018',
      body: 'A camp to create awareness about entrepreneurship among G.L. Bajaj students, with sessions by faculty from NIESBUD. Mr. H. P. Singh, an IIM Ahmedabad alumnus, spoke about entrepreneurship — its ups and downs, the risks involved, and its pros and cons. Mr. R. K. Chandra, a senior NIESBUD faculty member, explained how to approach the government for help with a venture, including loans and other support.',
      photos: [img('e-cell-awareness-camp-6feb18')],
    },
    {
      title: 'Entrepreneurship Orientation Programme',
      date: '26 September 2017',
      body: '',
      photos: [img('e-cell-entrepreneurship-26sep17-1'), img('e-cell-entrepreneurship-26sep17-2')],
    },
    {
      title: 'Mock IPL Auction',
      date: '22 September 2017',
      body: 'The second edition of the “Mock IPL Auction” by the Entrepreneurship Cell, GLBITM, drew over 31 teams of 2–3 members. Round one was a 20-question IPL quiz; the top 8 teams moved to a virtual bidding round, building a 15-player dream team (5 batsmen, 5 bowlers, 3 all-rounders, 2 wicket keepers, with 5 overseas players) within a ₹70 crore budget. Team Delhi Daredevils won with the highest points and took the ₹1,000 cash prize.',
      photos: [img('e-cell-mockipl-22sep17')],
    },
    {
      title: 'Ideation Challenge',
      date: '4 February 2016',
      body: 'Organised jointly by the Departments of ECE and Mechanical Engineering over two weeks. In stage one, participants pitched ideas to experts and investors; 15 teams moved on to a grooming session to learn how to build their idea into a startup. Six teams were declared winners and awarded support of up to ₹50,000 as seed funding for their ideas and projects. Dr. Rajeev Agrawal, Director GLBITM, congratulated the winners.',
      photos: [img('e-cell-ideationchallenge-4feb2016')],
    },
  ],
}

export const udyamiTeam = [
  ['Deeksha Singh', 'CSE (DS)', 'deeksha'],
  ['Deepansh Mishra', 'CSE (DS)', 'deepansh'],
  ['Daksh Chaudhary', 'CSE (DS)', 'daksh'],
  ['Anamika Pandey', 'CSE (AIML)', 'anamika'],
  ['Aayush Sharma', 'CSE (AI)', 'aayush'],
  ['Shubham Kumar Jha', 'CSE (AIML)', 'shubham'],
  ['Ratanpriya', 'CSE (DS)', 'ratanpriya'],
  ['Ashutosh Pandey', 'CSE (DS)', 'ashutosh'],
].map(([name, dept, key]) => ({ name, dept, year: '2nd year', photo: img(`team-uc-${key}`) }))

export const udyamiEvents = [
  {
    title: 'GL Bajaj team at National Entrepreneurship Challenge (NEC) 2025 Finals',
    date: '12 December 2025',
    body: 'A team of 15 students from Udyami Cell, led by Mr Arbaaz Nafees and Ms Deeksha Singh with faculty advisor Mr. Akash Deep, represented GL Bajaj at the NEC 2025 Finals organised by E-Cell, IIT Bombay (10–12 December 2025, IIT Bombay campus). NEC is among India’s largest student-driven entrepreneurship competitions. After multiple preliminary and regional elimination rounds, the team made the top 96 finalist teams nationally and achieved an All-India Rank of 37 in the Basic Track.',
    photos: [1, 2, 3, 4, 5].map((n) => img(`event-121225-121225-${n}`)),
  },
]
