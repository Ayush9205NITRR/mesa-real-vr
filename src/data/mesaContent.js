export const CONFIG = {
  // Paste your Google OAuth Client ID from Google Cloud Console to activate 1-tap Google Sign-In
  googleClientId: '',
  // Exact info session booking / registration link (query params ?lead=, utm_source, track are auto-appended)
  bookingUrl: 'https://mesaschool.co/ug-in-business-management-and-entrepreneurship/admissions/',
  // Mesa WhatsApp confirmation number (country code + number, no + or spaces, e.g. '919876543210')
  whatsappNumber: '',
  // Next Info Session start time in ISO 8601 for the 1-tap "Add to Calendar" button
  nextSessionStartIso: '2026-12-13T11:00:00+05:30',
  nextSessionDurationMins: 30,
  cohortSize: 200,
  campusName: 'WeWork Salarpuria Symbiosis',
  campusAddress: 'Bannerghatta Main Rd, Bengaluru 560076',
  verifiedDate: '7 Dec 2026',
};

export const GRAD_YEARS = [
  { id: '2027', label: 'Class 12 in 2027', eligible: true },
  { id: '2026', label: 'Class 12 in 2026 (Gap Year)', eligible: true },
  { id: '2028', label: 'Class 12 in 2028', eligible: false },
  { id: 'transfer', label: '1st Year College (Transfer)', eligible: true },
];

export const CHARACTER_TRAITS = [
  {
    id: 'brand_builder',
    name: 'Start a Real Brand',
    short: 'Real Brand',
    desc: 'Launch & sell real products in Year 1',
    icon: '🛍️',
  },
  {
    id: 'ai_maker',
    name: 'Build AI Apps',
    short: 'AI Builder',
    desc: 'Ship working AI tools — no coding needed',
    icon: '🤖',
  },
  {
    id: 'startup_intern',
    name: 'Work With Founders',
    short: '3 Internships',
    desc: 'Intern directly at top Indian startups',
    icon: '🚀',
  },
  {
    id: 'global_exposure',
    name: 'Global Exposure',
    short: 'Global Trips',
    desc: 'Silicon Valley, Singapore, Melbourne & London',
    icon: '🌍',
  },
];

export const MODULES = {
  wework_building: {
    id: 'wework_building',
    step: 1,
    tag: 'STOP 1 · WEWORK SALARPURIA SYMBIOSIS, BENGALURU',
    title: 'Your Campus Is a Real Startup Building',
    subtitle: 'Instead of an isolated college far outside the city, Mesa sits inside WeWork on Bannerghatta Road in Bengaluru.',
    sections: [
      {
        label: 'Share the Building With Real Startups',
        value: 'You take the same elevator and grab chai alongside real startup teams (like Zoapi & SaasBrew) working right in this building.',
      },
      {
        label: 'Built for Builders',
        value: 'Chai Point & coffee bar on the floor, modern glass discussion rooms, gym, football pitch, and sunlit workspaces open late.',
      },
      {
        label: 'Ready to Go Up?',
        value: 'Close this card and tap "Take Elevator Up ↑" at the entrance to ride up to Mesa’s floor.',
      },
    ],
    nextHint: 'Next: Tap "Take Elevator Up ↑" to ride up to Mesa’s Floor →',
    source: 'mesaschool.co · WeWork Salarpuria Symbiosis, Bengaluru',
  },

  founders: {
    id: 'founders',
    step: 2,
    tag: 'STOP 2 · MESA’S WEWORK FLOOR',
    title: 'Ankit Agarwal & Varun Limaye',
    subtitle: 'Leaders from Urban Company & Amazon who built Mesa — and sit on the exact same open floor as students.',
    sections: [
      {
        label: 'Ankit Agarwal · Co-Founder',
        value: 'Studied at IIT Bombay & Harvard Business School. Previously led large teams as Senior VP at Urban Company and worked at BCG.',
      },
      {
        label: 'Varun Limaye · Co-Founder',
        value: 'Studied at Kellogg (USA). Previously built products as Senior Product Manager at Amazon and led impact teams at Pratham Education.',
      },
      {
        label: 'Mesa School (Started in 2023)',
        value: '550+ students across programs · Backed with ₹110 Crore in funding (Oct 2026).',
      },
    ],
    nextHint: 'Next: Walk across the floor to meet your peers →',
    source: 'mesaschool.co · Verified 7 Dec 2026',
  },

  shantanu: {
    id: 'shantanu',
    step: 4,
    tag: 'STOP 4 · LIVE FOUNDER SESSION',
    title: 'Shantanu Deshpande & Visiting Founders',
    subtitle: 'At the far end of the floor, real Indian startup founders host live sessions, Q&As, and strategy challenges.',
    sections: [
      {
        label: 'Shantanu Deshpande · Founder, Bombay Shaving Co.',
        value: 'Visited Mesa’s Bengaluru campus to run a live campaign strategy challenge — giving students direct feedback on real business ideas.',
      },
      {
        label: 'More Founders Who Teach Here',
        value: 'Ghazal Alagh (Mamaearth), Anupam Mittal (Shaadi.com), Vidit Aatrey (Meesho) & Abhiraj Bhal (Urban Company).',
      },
      {
        label: 'World-Class Teachers Every Day',
        value: 'Professors from Kellogg (USA) & ex-IIM Bangalore, plus ex-Amazon leaders — Tim Calkins, Achal Bassamboo, Ramya Ranganathan & Ashank Bhandari.',
      },
    ],
    nextHint: 'Next: Tap "Your 4 Years + Global" or "Be Part of This Cohort →"',
    source: 'mesaschool.co · Verified 7 Dec 2026',
  },

  builders: {
    id: 'builders',
    step: 3,
    tag: 'STOP 3 · MEET THE STUDENTS',
    title: 'Real Things Built by 18–19 Year Olds',
    subtitle: 'Tap each student card to unlock what they achieved in Year 1:',
    isBuilderDeck: true,
    students: [
      {
        id: 'aaradhy',
        name: 'Aaradhy Jani',
        school: 'Shree Ram Vidyalaya · Palanpur, Gujarat',
        built: 'Saras Che (Snack Brand)',
        photo: './students/aaradhy.webp',
        revealPrompt: 'Tap to see Year-1 sales →',
        resultTag: '~₹96 Lakh sales in Year 1 · ₹0 spent on ads',
        storyUrl: 'https://mesaschool.co/ug/student-stories/saras-che-snacks/',
      },
      {
        id: 'devananda',
        name: 'Devananda Sudheesh',
        school: "L'école Chempaka · Thiruvananthapuram",
        built: "Willow (Tall Women's Clothing)",
        photo: './students/willow.webp',
        revealPrompt: 'Tap to see 3-month sales →',
        resultTag: '₹4 Lakh+ sales in 3 months · ₹0 spent on ads',
        storyUrl: 'https://mesaschool.co/ug/student-stories/devananda-sudheesh-willow/',
      },
      {
        id: 'ashutosh',
        name: 'Ashutosh Lath',
        school: 'Delhi Public School, Nacharam · Hyderabad',
        built: 'Job Hunter AI (AI Career App)',
        photo: './students/ashutosh.webp',
        revealPrompt: 'Tap to see what he earned at 18 →',
        resultTag: '₹85 Lakh+/yr ($100K) in sales at age 18',
        storyUrl: 'https://mesaschool.co/ug/student-stories/ashutosh-lath-fanout-sh/',
      },
      {
        id: 'dyumna',
        name: 'Dyumna Madan',
        school: 'Goa',
        built: 'Noklu (Gen Z Jelly Snack)',
        photo: './students/dyumna.webp',
        revealPrompt: 'Tap to see investor backing →',
        resultTag: 'Raised ~₹14 Crore (backed by Nikhil Kamath)',
        storyUrl: 'https://msl.mesaschool.co.in/portfolio',
      },
    ],
    cohortFact: 'In Year 1 alone, 24 student teams sold ₹75 Lakh worth of products in 8 weeks and built 50+ AI apps.',
    nextHint: 'Next: Check out YOUR Desk right beside them →',
    source: 'mesaschool.co/ug/student-work/ · 7 Dec 2026',
  },

  your_desk: {
    id: 'your_desk',
    step: 4,
    tag: 'STOP 4 · YOUR DESK (CLASS OF 2030)',
    title: 'Which Path Excites You Most?',
    subtitle: 'Tap any path to see how it works at Mesa:',
    isTrackPicker: true,
    tracks: [
      {
        id: 'd2c',
        title: 'Start Your Own Brand',
        desc: 'Create a real product (food, fashion, or lifestyle) and sell it to real customers in 8 weeks.',
        proof: 'In Semester 1, 24 student teams launched real brands and sold ₹75 Lakh worth of products in just 8 weeks — like Aaradhy from Palanpur.',
      },
      {
        id: 'ai',
        title: 'Build an AI App or Tool',
        desc: 'Use modern AI tools to build working apps — even if you have never coded before.',
        proof: 'In Semester 1, 100 students built 32 working AI apps in 8 weeks — and the top 10 pitched their apps directly to real investors.',
      },
      {
        id: 'founders_office',
        title: 'Intern Directly With Startup Founders',
        desc: 'Work side-by-side with founders at fast-growing Indian startups instead of doing boring paperwork.',
        proof: 'Starting Semester 2, students intern directly with founders at Zomato, Bombay Shaving Co., Mumbai Pav Co., and Sakhi.',
      },
      {
        id: 'global_immersion',
        title: 'Global Immersion Trips',
        desc: 'Travel to Silicon Valley, Singapore (NUS), Melbourne, or London (LSE) to learn from global startups.',
        proof: 'The founding UG batch completed a 6-week Silicon Valley trip — Krrish Goel placed Top 6 of 300+ at an AWS Hackathon in San Francisco. (Optional, extra fee.)',
      },
    ],
    nextHint: 'Next: See how all 4 years stack up →',
    source: 'mesaschool.co/ug/curriculum/ & /ug/global-immersions/ · 7 Dec 2026',
  },

  four_years: {
    id: 'four_years',
    step: 5,
    tag: 'STOP 5 · LEVEL UP YOUR 4 YEARS',
    title: 'What Your 4 Years Look Like',
    subtitle: 'Tap Year 1 → Year 4 to watch your real-world experience grow:',
    isFourYearTimeline: true,
    years: [
      {
        year: 'Year 1',
        badge: 'Start & Build',
        internships: '1 Internship',
        aiHours: '100+ AI Hrs',
        builds: '2 Real Projects',
        whatYouBuild: 'Launch your own small business in 8 weeks + build your first working AI app.',
        realWorldProof: 'Business basics + your 1st Startup Internship working closely with a founder.',
      },
      {
        year: 'Year 2',
        badge: 'Grow & Sell',
        internships: '2 Internships',
        aiHours: '200+ AI Hrs',
        builds: '4 Real Projects',
        whatYouBuild: 'Build advanced AI products + join a social-impact project (Changemaker Fellowship).',
        realWorldProof: 'Learn digital marketing, sales & how investors work + your 2nd Startup Internship.',
      },
      {
        year: 'Year 3',
        badge: 'Lead Teams',
        internships: '3 Internships',
        aiHours: '300+ AI Hrs',
        builds: '5 Real Projects',
        whatYouBuild: 'Build your own content channel (Creator Garage) + pick 6 subjects you love.',
        realWorldProof: 'Learn negotiation & leading teams + your 3rd Startup Internship.',
      },
      {
        year: 'Year 4',
        badge: 'Launchpad',
        internships: '1 Full Year',
        aiHours: '400+ AI Hrs',
        builds: 'Startup or Job',
        whatYouBuild: 'Pick your final path: spend the full year building your own startup OR work full-time at a top startup.',
        realWorldProof: 'You graduate with 1 full year of real work experience and a portfolio of things you actually built.',
      },
    ],
    globalNote: 'Optional Global Trips (extra fee):',
    globalSpots: [
      { name: 'Silicon Valley, USA', detail: '6-week tech trip near UC Berkeley & San Francisco startups.' },
      { name: 'Singapore (NUS)', detail: 'Asia business & innovation immersion at NUS.' },
      { name: 'Melbourne, Australia', detail: 'Global business module with Melbourne Business School.' },
      { name: 'London (LSE)', detail: 'Global finance & markets exposure at LSE, UK.' },
    ],
    nextHint: 'Tap Continue to see how to join the Cohort of 200 →',
    source: 'mesaschool.co/ug/curriculum/ & /ug/global-immersions/ · 7 Dec 2026',
  },
};

export const CLOSING_CONTENT = {
  badge: '200-STUDENT COHORT · 5-STEP SELECTION',
  title: 'Be Part of This Cohort',
  registeredBanner:
    'Your Info Session seat is your Step 1 unlock. You only receive the MSAT exam link after attending this 30-minute session.',
  newVisitorBanner:
    'Only 200 students are selected per batch. Step 1 is attending the free 30-minute Info Session — it unlocks your MSAT exam link.',
  steps: [
    { num: '1', title: 'Compulsory 30-min Online Info Session', desc: 'Unlocks your MSAT link (You are here)', current: true },
    { num: '2', title: 'MSAT Online Test (66 mins)', desc: 'Simple logic, basic maths, a short email, and 2 short video answers' },
    { num: '3', title: 'Application Form', desc: 'Share your school life, hobbies, and anything you have tried' },
    { num: '4', title: '15-min AI Voice Interview', desc: 'Solve 2 fun, practical business situations' },
    { num: '5', title: 'In-Person Interview Day', desc: 'Group problem-solving + a 1-on-1 chat with Mesa leaders' },
  ],
  disclosure:
    'Good to know: Mesa is a 4-year residential program in Bengaluru (including 1 year of real work). You get a Professional Certificate from Mesa (not a college degree), and you can also do an approved online BBA alongside from IIM Bangalore, NMIMS, or IIM Udaipur. Fees: ₹49.5L for 4 years, scholarships up to 75% on tuition.',
  source: 'mesaschool.co/ug-in-business-management-and-entrepreneurship/admissions/ · 7 Dec 2026',
};
