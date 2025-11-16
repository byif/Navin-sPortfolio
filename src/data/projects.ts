export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  features: string[];
  category: string;
  icon: string;
}

export const projects: Project[] = [
  {
    id: "ai-career-advisor",
    title: "AI Career Advisor Web App",
    shortDescription: "ML-powered career prediction with resume scoring and interview monitoring",
    fullDescription: "A comprehensive AI-powered platform that predicts the best-fit careers for students and professionals based on their skills, interests, and experience. The system includes advanced resume scoring, personalized internship and job recommendations, and real-time interview monitoring using facial emotion recognition and suspicious activity detection.",
    technologies: ["Flask", "Python", "Machine Learning", "Deep Learning", "OpenCV", "Computer Vision", "NLP"],
    features: [
      "Career prediction using ML algorithms",
      "AI-powered resume score prediction",
      "Personalized dashboard for internships and jobs",
      "Real-time interview monitoring with face emotion recognition",
      "Suspicious activity detection during interviews",
      "Data visualization and analytics",
      "User authentication and profile management"
    ],
    category: "AI & Machine Learning",
    icon: "Brain"
  },
  {
    id: "resume-screening-nlp",
    title: "Resume Screening System",
    shortDescription: "NLP-based resume matching with BERT and semantic similarity",
    fullDescription: "An intelligent resume screening system that leverages Natural Language Processing and BERT transformers to extract text from resumes, match them to job descriptions, and rank candidates based on semantic similarity. This system significantly reduces hiring time and improves candidate matching accuracy.",
    technologies: ["Python", "BERT", "NLP", "Deep Learning", "Transformers", "spaCy", "Flask"],
    features: [
      "Automated text extraction from PDF and DOCX resumes",
      "BERT-based semantic similarity matching",
      "Job description parsing and analysis",
      "Intelligent candidate ranking system",
      "Skills extraction and mapping",
      "Batch processing for multiple resumes",
      "RESTful API for integration"
    ],
    category: "NLP & Deep Learning",
    icon: "FileText"
  },
  {
    id: "budget-buddy",
    title: "Budget Buddy – Expense Tracker",
    shortDescription: "Smart expense tracking with visual insights and budget management",
    fullDescription: "A user-friendly expense tracking application that helps individuals manage their finances effectively. Features include income and expense tracking, category-wise analysis, visual insights through charts and graphs, and monthly budget reports with recommendations.",
    technologies: ["React", "JavaScript", "Chart.js", "Local Storage", "CSS3"],
    features: [
      "Track income and expenses by category",
      "Visual insights with interactive charts",
      "Monthly budget reports and summaries",
      "Category-wise spending analysis",
      "Budget vs actual spending comparison",
      "Expense history and search functionality",
      "Export data to CSV"
    ],
    category: "Web Development",
    icon: "Wallet"
  },
  {
    id: "grocery-mart",
    title: "Grocery Mart – Online Grocery Store",
    shortDescription: "Full-featured e-commerce platform for online grocery shopping",
    fullDescription: "A modern e-commerce web application for online grocery shopping featuring product listings with images and prices, advanced search and filtering, shopping cart management, and a clean checkout interface. Built with responsive design for seamless shopping across all devices.",
    technologies: ["React", "JavaScript", "CSS3", "React Router", "Context API"],
    features: [
      "Product catalog with images and detailed descriptions",
      "Category-based product organization",
      "Advanced search and filter functionality",
      "Shopping cart with quantity management",
      "Price calculation and discount system",
      "Checkout interface with form validation",
      "Responsive design for mobile and desktop"
    ],
    category: "Web Development",
    icon: "ShoppingCart"
  },
  {
    id: "intruder-alert",
    title: "Intruder Alert System",
    shortDescription: "Real-time face recognition for security with intruder detection",
    fullDescription: "An advanced security system that uses facial recognition to identify known and unknown individuals. When an unknown face is detected, the system immediately triggers an intruder alert with timestamp and snapshot capabilities. Ideal for home and office security applications.",
    technologies: ["Python", "OpenCV", "Deep Learning", "DeepFace", "Face Recognition", "Flask"],
    features: [
      "Real-time face detection and recognition",
      "Known vs unknown face classification",
      "Automatic intruder alert system",
      "Face registration and database management",
      "Snapshot capture on alert",
      "Alert history and logging",
      "Web-based monitoring interface"
    ],
    category: "Computer Vision",
    icon: "Shield"
  },
  {
    id: "face-detection",
    title: "Face Detection App",
    shortDescription: "Accurate real-time face detection using advanced computer vision",
    fullDescription: "A high-performance face detection application built with OpenCV and deep learning techniques. The system provides accurate real-time detection of faces in images and video streams, with support for multiple faces and various lighting conditions.",
    technologies: ["Python", "OpenCV", "Deep Learning", "CNN", "dlib"],
    features: [
      "Real-time face detection in video streams",
      "Multi-face detection support",
      "Bounding box visualization",
      "Detection confidence scoring",
      "Image and video input support",
      "Performance optimization for speed",
      "Export detected faces"
    ],
    category: "Computer Vision",
    icon: "ScanFace"
  }
];
