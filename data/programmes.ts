export interface Programme {
  id: string;
  title: string;
  category: 'undergraduate' | 'postgraduate' | 'professional';
  duration: string;
  faculty: string;
  image: string;
  description: string;
  admissionRequirements: string[];
  careerOpportunities: string[];
}

export const programmesData: Programme[] = [
  {
    id: "comp-sci-bsc",
    title: "B.Sc. Computer Science",
    category: "undergraduate",
    duration: "4 Years",
    faculty: "Faculty of Science & Technology",
    image: "https://picsum.photos/seed/computer_science/800/600",
    description: "Explore the theoretical foundations of computation and master practical software engineering, artificial intelligence, database systems, and computer networks. Designed to build the builders of tomorrow's digital infrastructure.",
    admissionRequirements: [
      "Minimum of 5 credits in O'Level / high school equivalent including Mathematics, English, and Physics.",
      "Satisfactory score in the University Entrance Examination.",
      "A strong passion for problem-solving and logical reasoning."
    ],
    careerOpportunities: [
      "Software Developer",
      "Systems Analyst",
      "Database Administrator",
      "AI/Machine Learning Engineer",
      "IT Consultant"
    ]
  },
  {
    id: "cyber-security-bsc",
    title: "B.Sc. Cyber Security",
    category: "undergraduate",
    duration: "4 Years",
    faculty: "Faculty of Science & Technology",
    image: "https://picsum.photos/seed/cybersecurity/800/600",
    description: "Develop the skills to protect critical network infrastructures, investigate security breaches, and defend organizations against sophisticated malicious threats. Includes advanced cryptography, digital forensics, and ethical hacking.",
    admissionRequirements: [
      "Minimum of 5 credits in O'Level / high school equivalent including Mathematics, English, Physics, and any other two science subjects.",
      "Passed university baseline assessment tests."
    ],
    careerOpportunities: [
      "Information Security Officer",
      "Penetration Tester",
      "Digital Forensics Examiner",
      "Security Operations Center (SOC) Analyst",
      "Cybersecurity Consultant"
    ]
  },
  {
    id: "software-eng-bsc",
    title: "B.Sc. Software Engineering",
    category: "undergraduate",
    duration: "4 Years",
    faculty: "Faculty of Science & Technology",
    image: "https://picsum.photos/seed/software_engineering/800/600",
    description: "A deep dive into software design patterns, agile project management, systems architecture, mobile and cloud computing. Learn to deliver robust, scalable, and secure software applications.",
    admissionRequirements: [
      "5 O'Level credits including English Language, Mathematics, Physics, and Chemistry.",
      "Excellent grades in STEM courses."
    ],
    careerOpportunities: [
      "Full Stack Engineer",
      "Mobile App Developer",
      "Cloud Architect",
      "DevOps Specialist",
      "Software Quality Assurance Engineer"
    ]
  },
  {
    id: "accounting-bsc",
    title: "B.Sc. Accounting",
    category: "undergraduate",
    duration: "4 Years",
    faculty: "Faculty of Administration & Business",
    image: "https://picsum.photos/seed/accounting/800/600",
    description: "Understand financial reporting, cost analysis, tax regulations, auditing, and corporate governance. Built in partnership with professional bodies for early credentialing.",
    admissionRequirements: [
      "5 O'Level credits including English Language, Mathematics, Economics, and Financial Accounting / Commerce."
    ],
    careerOpportunities: [
      "Chartered Accountant",
      "Financial Auditor",
      "Forensic Accountant",
      "Tax Consultant",
      "Chief Financial Officer (CFO)"
    ]
  },
  {
    id: "bus-admin-bsc",
    title: "B.Sc. Business Administration",
    category: "undergraduate",
    duration: "4 Years",
    faculty: "Faculty of Administration & Business",
    image: "https://picsum.photos/seed/business/800/600",
    description: "Cultivate leadership, strategic thinking, marketing strategies, and organizational behavior. Prepares students to lead modern corporations or launch their own successful ventures.",
    admissionRequirements: [
      "5 O'Level credits including English Language, Mathematics, Economics, and Business Methods."
    ],
    careerOpportunities: [
      "Business Operations Manager",
      "Management Consultant",
      "Marketing Director",
      "Entrepreneur / Venture Capitalist",
      "Brand Strategist"
    ]
  },
  {
    id: "economics-bsc",
    title: "B.Sc. Economics",
    category: "undergraduate",
    duration: "4 Years",
    faculty: "Faculty of Social Sciences",
    image: "https://picsum.photos/seed/economics/800/600",
    description: "Analyze microeconomic models, macroeconomic trends, econometrics, and public policy. Develop data-driven insights into trade, finance, resource allocation, and market systems.",
    admissionRequirements: [
      "5 O'Level credits including English Language, Mathematics, Economics, and two other social science subjects."
    ],
    careerOpportunities: [
      "Policy Analyst",
      "Economic Consultant",
      "Financial Analyst",
      "Market Research Analyst",
      "Investment Strategist"
    ]
  },
  {
    id: "nursing-bnsc",
    title: "Bachelor of Nursing Science (B.N.Sc.)",
    category: "undergraduate",
    duration: "5 Years",
    faculty: "Faculty of Basic Medical Sciences",
    image: "https://picsum.photos/seed/nursing/800/600",
    description: "Receive rigorous scientific and clinical training in patient care, public health nursing, pharmacology, and medical-surgical nursing. Includes intensive hospital placements and laboratory simulations.",
    admissionRequirements: [
      "5 O'Level credits including English, Mathematics, Biology, Chemistry, and Physics.",
      "Successful completion of the physical and psychological screening exercises."
    ],
    careerOpportunities: [
      "Registered Nurse (RN)",
      "Clinical Nurse Specialist",
      "Public Health Nurse",
      "Healthcare Administrator",
      "Nurse Researcher"
    ]
  },
  {
    id: "public-health-mph",
    title: "Master of Public Health (MPH)",
    category: "postgraduate",
    duration: "2 Years",
    faculty: "Faculty of Basic Medical Sciences",
    image: "https://picsum.photos/seed/public_health/800/600",
    description: "Analyze epidemiology, health policies, biostatistics, environmental hazards, and disease prevention programs. Geared towards experienced professionals looking to lead health initiatives on a global scale.",
    admissionRequirements: [
      "A Bachelor's degree (minimum Second Class Lower) in Medicine, Nursing, Pharmacy, Biology, or a related healthcare field.",
      "Two academic or professional recommendation letters."
    ],
    careerOpportunities: [
      "Epidemiologist",
      "Public Health Officer / Director",
      "Global Health Policy Advisor",
      "NGO Health Advisor",
      "Biostatistician"
    ]
  },
  {
    id: "mass-comm-bsc",
    title: "B.Sc. Mass Communication",
    category: "undergraduate",
    duration: "4 Years",
    faculty: "Faculty of Social Sciences",
    image: "https://picsum.photos/seed/journalism/800/600",
    description: "Develop a multifaceted understanding of digital journalism, public relations, television broadcasting, content creation, and media ethics. Learn inside state-of-the-art radio and TV broadcast studios.",
    admissionRequirements: [
      "5 O'Level credits including English Language, Literature in English, Mathematics, and two other arts/social science subjects."
    ],
    careerOpportunities: [
      "Multimedia Journalist",
      "Public Relations Consultant",
      "Broadcast Producer / Presenter",
      "Digital Content Strategist",
      "Media Communications Manager"
    ]
  },
  {
    id: "law-llb",
    title: "Bachelor of Laws (LL.B.)",
    category: "undergraduate",
    duration: "5 Years",
    faculty: "Faculty of Law",
    image: "https://picsum.photos/seed/law/800/600",
    description: "Master legal reasoning, contract law, constitutional law, international law, and litigation. Prepares students for professional law school and a distinguished career in the bar or judiciary.",
    admissionRequirements: [
      "5 O'Level credits including English Language, Literature in English, Mathematics, and two other humanities/arts subjects.",
      "Outstanding performance in the University Legal Aptitude Interview."
    ],
    careerOpportunities: [
      "Legal Practitioner",
      "Corporate Legal Counsel",
      "Judicial Clerk",
      "Compliance Officer",
      "Diplomat / Human Rights Advocate"
    ]
  },
  {
    id: "political-sci-bsc",
    title: "B.Sc. Political Science",
    category: "undergraduate",
    duration: "4 Years",
    faculty: "Faculty of Social Sciences",
    image: "https://picsum.photos/seed/politics/800/600",
    description: "Understand political theories, comparative politics, international relations, public administration, and foreign policy formulations. Learn how institutions govern societies and manage international conflicts.",
    admissionRequirements: [
      "5 O'Level credits including English Language, Government or History, Mathematics, and two other social science courses."
    ],
    careerOpportunities: [
      "Political Analyst",
      "Legislative Assistant",
      "Diplomatic Service Officer",
      "Public Relations Specialist",
      "Political Campaign Manager"
    ]
  },
  {
    id: "architecture-barch",
    title: "Bachelor of Architecture (B.Arch.)",
    category: "undergraduate",
    duration: "5 Years",
    faculty: "Faculty of Environmental Sciences",
    image: "https://picsum.photos/seed/architecture/800/600",
    description: "Integrate artistic creativity with engineering principles. Learn architectural history, spatial design, building materials, sustainable architectural design, and modern CAD/BIM rendering technologies.",
    admissionRequirements: [
      "5 O'Level credits including English, Mathematics, Physics, Fine Arts / Technical Drawing, and Geography / Chemistry."
    ],
    careerOpportunities: [
      "Architect",
      "Urban Planner",
      "Interior Designer",
      "Sustainable Design Consultant",
      "Project Manager"
    ]
  },
  {
    id: "business-admin-mba",
    title: "Master of Business Administration (MBA)",
    category: "postgraduate",
    duration: "2 Years",
    faculty: "Faculty of Administration & Business",
    image: "https://picsum.photos/seed/mba/800/600",
    description: "Accelerate your career with our executive-level MBA program covering corporate strategy, global economics, venture capital, executive leadership, and advanced marketing science.",
    admissionRequirements: [
      "A bachelor's degree in any field with a minimum of 3 years of post-graduation professional work experience.",
      "Acceptable GMAT/GRE scores or passing marks in the Executive Admission Exam."
    ],
    careerOpportunities: [
      "Executive Director",
      "Strategy Consultant",
      "Venture Capital Partner",
      "Management Director",
      "Business Transformation Lead"
    ]
  },
  {
    id: "data-analytics-cert",
    title: "Professional Certificate in Data Analytics",
    category: "professional",
    duration: "6 Months",
    faculty: "Faculty of Science & Technology",
    image: "https://picsum.photos/seed/data_analytics/800/600",
    description: "A highly practical, fast-track boot camp to master SQL, Python, Tableau, and Excel. Focuses on turning raw commercial and technical data into interactive, actionable executive dashboards.",
    admissionRequirements: [
      "Basic computer literacy and a high school diploma / equivalent.",
      "Must pass a basic numerical and logical aptitude test."
    ],
    careerOpportunities: [
      "Data Analyst",
      "Business Intelligence Analyst",
      "Reporting Analyst",
      "Operations Analyst"
    ]
  }
];
