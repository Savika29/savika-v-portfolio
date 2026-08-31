import {
  EducationItem,
  InternshipItem,
  SkillCategory,
  ProjectItem,
  CertificationItem,
  AchievementItem,
  ExtracurricularItem
} from '../types';

export const personalInfo = {
  name: "SAVIKA V",
  greeting: "Hello, I'm",
  title: "AI & Data Science Student",
  animatedRoles: [
    "AI & Data Science Student",
    "Aspiring Software Engineer",
    "Python Developer",
    "Machine Learning Enthusiast",
    "Logical Thinker"
  ],
  tagline: "Building intelligent AI and Data Science solutions using Python and Machine Learning for real-world impact.",
  email: "savikaveerabhadrasamy@gmail.com",
  phone: "+91 9940860121",
  location: "Tamil Nadu, India",
  photo: "/savika.png",
  aboutBio: "I am SAVIKA V, currently pursuing B.Tech in Artificial Intelligence and Data Science at Dr. Mahalingam College of Engineering and Technology, Tamil Nadu.\n\nI enjoy building intelligent applications using Python, Artificial Intelligence, Machine Learning and Data Science while continuously improving my technical and analytical skills through practical projects."
};

export const aboutCards = [
  {
    title: "Education",
    subtitle: "B.Tech AI & DS",
    detail: "CGPA: 8.55 (Ongoing)",
    icon: "GraduationCap",
    color: "cyan"
  },
  {
    title: "Internship",
    subtitle: "Accent Techno Soft",
    detail: "Python with Data Science",
    icon: "Briefcase",
    color: "purple"
  },
  {
    title: "Projects",
    subtitle: "3 Core Applications",
    detail: "AI, CNN & Java DBMS",
    icon: "FolderGit2",
    color: "sky"
  },
  {
    title: "Achievements",
    subtitle: "Hackathons & Honors",
    detail: "SIH, Quiz Mania, French Merit",
    icon: "Trophy",
    color: "amber"
  }
];

export const educationData: EducationItem[] = [
  {
    institution: "Dr. Mahalingam College of Engineering and Technology",
    degree: "B.Tech Artificial Intelligence and Data Science",
    duration: "Jun 2025 – Sep 2027",
    score: "8.55 (Ongoing)",
    scoreType: "CGPA",
    type: "college",
    details: [
      "Specialized in Artificial Intelligence, Machine Learning algorithms, and data modeling.",
      "Developing scalable full-stack and machine learning software solutions."
    ]
  },
  {
    institution: "Metro Matriculation Higher Secondary School",
    degree: "Higher Secondary (HSC)",
    duration: "2023",
    score: "89.83%",
    scoreType: "HSC Percentage",
    type: "school",
    details: [
      "Completed Higher Secondary Education with academic distinction (89.83%).",
      "Awarded Merit Award for Highest Mark in French."
    ]
  }
];

export const internshipData: InternshipItem[] = [
  {
    role: "Python with Data Science (Onsite)",
    type: "Onsite Internship",
    company: "Accent Techno Soft",
    location: "Coimbatore",
    duration: "Jun 2025",
    description: [
      "Learned Pandas and NumPy for high-performance mathematical and tabular data manipulation.",
      "Applied Machine Learning concepts to real-world business datasets.",
      "Performed Data Validation to guarantee pipeline consistency and data cleanliness.",
      "Worked on Exploratory Data Analysis (EDA) tasks to extract critical statistical patterns."
    ],
    technologies: ["Python", "Pandas", "NumPy", "Machine Learning"]
  }
];

export const skillsData: SkillCategory[] = [
  {
    category: "Programming",
    icon: "Code2",
    skills: ["Python", "Java"]
  },
  {
    category: "AI & Data Science",
    icon: "Brain",
    skills: ["Machine Learning", "Exploratory Data Analysis", "Data Validation"]
  },
  {
    category: "Database",
    icon: "Database",
    skills: ["MySQL", "MongoDB (Basics)"]
  },
  {
    category: "Tools",
    icon: "Wrench",
    skills: ["Power BI", "VS Code", "IntelliJ IDEA"]
  },
  {
    category: "Soft Skills",
    icon: "Sparkles",
    skills: [
      "Analytical Thinking",
      "Logical Thinking",
      "Verbal Communication",
      "Written Communication"
    ]
  }
];

export const projectsData: ProjectItem[] = [
  {
    id: "hr-ai-website",
    title: "HR AI Website",
    duration: "Dec 2024 – Mar 2025",
    description: "AI-powered HR chatbot using Rasa, Flask and SQLite for employee query automation and HR workflow optimization.",
    techStack: ["Python", "Flask", "Rasa", "SQLite"],
    features: [
      "AI Chatbot",
      "Employee Query Automation",
      "Dashboard",
      "Backend Logic"
    ],
    githubPlaceholder: true,
    hasLiveDemo: false,
    details: {
      overview: "An automated enterprise HR assistant engineered to streamline corporate query resolution and internal HR workflow management through conversational NLP.",
      keyHighlights: [
        "Implemented Rasa NLU pipeline for conversational intent parsing and contextual employee queries.",
        "Built Flask backend microservice with robust routing and API endpoints.",
        "Designed SQLite relational schemas for employee tickets, policy queries, and status tracking.",
        "Engineered administrative dashboard for HR staff to monitor frequent query topics."
      ],
      technicalArchitecture: [
        "Frontend: Interactive Web Dashboard & Chat Widget",
        "NLP & Dialog Engine: Rasa Core & Rasa NLU",
        "API & Backend: Flask (Python)",
        "Database: SQLite"
      ],
      outcomes: [
        "Reduced manual HR response overhead by automating frequent workplace inquiries.",
        "Provided seamless 24/7 instant query resolution for staff members."
      ]
    }
  },
  {
    id: "deepfake-detection",
    title: "Deepfake Detection on Image",
    duration: "Aug 2025 – Nov 2025",
    description: "Dense CNN model using Python, TensorFlow and OpenCV for manipulated image detection and facial feature analysis.",
    techStack: ["Python", "TensorFlow", "OpenCV"],
    features: [
      "CNN Model",
      "Face Image Analysis",
      "Image Preprocessing",
      "Deepfake Prediction"
    ],
    githubPlaceholder: true,
    hasLiveDemo: false,
    details: {
      overview: "Computer vision and deep learning solution aimed at classifying facial image authenticity and identifying subtle artifacts introduced by generative image models.",
      keyHighlights: [
        "Constructed a Dense Convolutional Neural Network (CNN) architecture with TensorFlow.",
        "Integrated OpenCV pipelines for face cropping, facial alignment, noise reduction, and normalization.",
        "Trained models to identify blending boundaries and frequency inconsistencies in deepfake images.",
        "Calculated probabilistic confidence scores for image integrity verification."
      ],
      technicalArchitecture: [
        "Model Framework: TensorFlow / Keras Dense CNN",
        "Computer Vision: OpenCV (Face detection, alignment & normalization)",
        "Language: Python",
        "Evaluation: Binary cross-entropy loss, precision, recall & ROC-AUC analysis"
      ],
      outcomes: [
        "Achieved strong predictive classification for genuine vs. manipulated facial assets.",
        "Robust preprocessing pipeline resilient to minor compression artifacts."
      ]
    }
  },
  {
    id: "zoo-management",
    title: "Zoo Management System",
    duration: "Aug 2023 – Sep 2023",
    description: "Java and MySQL CRUD application for zoo management, records cataloging, and database management.",
    techStack: ["Java", "MySQL"],
    features: [
      "CRUD Operations",
      "Database Management",
      "Animal Record System"
    ],
    githubPlaceholder: true,
    hasLiveDemo: false,
    details: {
      overview: "A desktop database management application designed for zoological parks to catalog, monitor, and manage animal health, feeding schedules, and habitat logs.",
      keyHighlights: [
        "Implemented full CRUD (Create, Read, Update, Delete) workflows using core Java and JDBC.",
        "Structured normalized relational tables in MySQL for species, enclosures, caretakers, and health logs.",
        "Designed structured input validation to prevent incorrect data entries.",
        "Implemented record filtering and search queries for rapid information lookup."
      ],
      technicalArchitecture: [
        "Programming Language: Java",
        "Database: MySQL Relational Database",
        "Connectivity: JDBC (Java Database Connectivity)",
        "Architecture: Modular MVC-style structure"
      ],
      outcomes: [
        "Eliminated paper records with centralized digital tracking.",
        "Streamlined data access for zoo administrators and care staff."
      ]
    }
  }
];

export const certificationsData: CertificationItem[] = [
  {
    title: "Lingua Skills — CEFR B1",
    organization: "Cambridge Assessment English",
    year: "2024",
    verified: true
  },
  {
    title: "Communication, Teamwork and Professional Skills",
    organization: "NPTEL",
    subOrg: "IIT Roorkee",
    verified: true
  },
  {
    title: "Exploratory Data Analysis and Data Visualization",
    organization: "Coursera",
    year: "2025",
    verified: true
  }
];

export const achievementsData: AchievementItem[] = [
  {
    title: "3rd Prize — Quiz Mania",
    year: "2024",
    tag: "AI & DS Department, MCET"
  },
  {
    title: "Participated in Smart India Hackathon",
    year: "2025",
    tag: "National Level"
  },
  {
    title: "Merit Award — Highest Mark in French",
    year: "2023",
    tag: "Academic Excellence"
  }
];

export const extracurricularData: ExtracurricularItem[] = [
  {
    title: "NSS Volunteer for Two Years",
    description: "Dedicated National Service Scheme volunteer contributing to community outreach, literacy initiatives, civic awareness camps, and social development.",
    tag: "Community Leadership"
  },
  {
    title: "Professional Pencil Sketch Artist",
    description: "Focused on expressive and detail-oriented artwork, capturing complex textures, anatomical precision, and realistic chiaroscuro portraiture.",
    tag: "Creative Arts"
  }
];
