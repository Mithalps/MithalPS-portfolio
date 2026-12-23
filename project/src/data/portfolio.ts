export type Project = {
  number: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  technologies: string[];
  description: string;
  image: string;
  imageAlt: string;
  github?: string;
  demo?: string;
};

export type Experience = {
  year: string;
  organisation: string;
  location: string;
  role: string;
  description: string;
};

export type Achievement = {
  year?: string;
  category: string;
  title: string;
  description: string;
};

export type Education = {
  institution: string;
  qualification: string;
  specialisation?: string;
  location: string;
  period: string;
  score: string;
};

export const projects: Project[] = [
  {
    number: '01',
    title: 'FasalBima Pramaan',
    subtitle: 'Voice-Guided PMFBY Crop Insurance Claim Assistant',
    category: 'AI-Powered Application / Agriculture Technology',
    year: '2026',
    technologies: ['React', 'FastAPI', 'SQLite', 'TensorFlow', 'Groq Whisper'],
    description: 'Engineered an end-to-end multilingual crop-insurance claim pipeline with voice-guided workflows and REST-based automated evidence generation. Integrated Groq Whisper transcription, EfficientNetB0 crop-damage classification, Open-Meteo weather validation, and QR-verifiable, Aadhaar-masked PDF evidence reports. Built with React, FastAPI, and SQLite and deployed on Vercel and Render.',
    github: 'https://github.com/Mithalps/fasalbima-pramaan',
    demo: 'https://fasalbima-pramaan.vercel.app/',
    image: 'https://images.pexels.com/photos/159299/graphic-design-studio-tracfone-programming-html-159299.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A dual screen creative coding workspace',
  },
  {
    number: '02',
    title: 'Driver Drowsiness Detection',
    subtitle: 'Lightweight CNN-Based Embedded Alert System',
    category: 'Computer Vision / Deep Learning / Embedded Systems',
    year: '2025',
    technologies: ['Python', 'OpenCV', 'TensorFlow Lite', 'Arduino Uno', 'PySerial'],
    description: 'Designed a lightweight real-time driver drowsiness detection system using custom CNN-based eye-state classification on 24×24 grayscale eye crops and Arduino-powered alerts. Trained on the MRL Eye Dataset, reaching approximately 96.5% classification accuracy and less than 1% false-alarm rate, then applied TensorFlow Lite INT8 quantization for lightweight inference with USB serial communication, buzzer and I2C LCD alerts after consecutive closed-eye frame detection.',
    github: 'https://github.com/Mithalps/driver-drowsiness-detection',
    image: 'https://static.tildacdn.com/tild3164-3339-4661-a530-656661333135/003-2.jpg',
    imageAlt: 'AI-powered driver monitoring with facial landmark tracking',
  },
  {
    number: '03',
    title: 'CellSage AI',
    subtitle: 'Agentic RAG Copilot for EV Battery Manufacturing Root Cause Analysis',
    category: 'Agentic AI / Retrieval-Augmented Generation',
    year: '2026',
    technologies: ['LangGraph', 'FastAPI', 'ChromaDB', 'Groq', 'SQLite'],
    description: 'Architected an agentic AI-powered root-cause analysis system for EV battery manufacturing, combining a four-agent LangGraph state machine with ChromaDB cosine-similarity retrieval. Built source-grounded outputs, eight FastAPI endpoints, SQLite persistence, and PDF reporting for manufacturing analysis.',
    github: 'https://github.com/Mithalps/CeLLSageAI',
    demo: 'https://cellsage-ai-demo.vercel.app/',
    image: 'https://images.pexels.com/photos/10952245/pexels-photo-10952245.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'A dark, moody urban scene with neon light',
  },
  {
  number: '04',
  title: 'OrbitSense AI — Satellite Drag Simulator',
  subtitle: 'AI-Powered Orbital Analytics & Atmospheric Drag Prediction Platform',
  category: 'AI / Machine Learning · Aerospace',
  year: '2026',
  technologies: ['Python', 'Flask', 'Scikit-learn', 'Random Forest', 'NumPy', 'Pandas', 'Plotly.js', 'Three.js', 'SQLite', 'SHAP'],
  description: 'Developed an AI-powered orbital analytics platform combining machine learning with physics-based orbital mechanics to predict atmospheric drag, orbital decay, satellite lifetime, and re-entry risk. Integrated space weather parameters (F10.7, Kp, and Ap indices), RK4 orbital propagation, mission health classification, and an explainability module for feature contribution analysis.',
  github: 'https://github.com/Mithalps/satellite-drag-simulator',
  image: 'https://images.pexels.com/photos/586063/pexels-photo-586063.jpeg',
  imageAlt: 'Satellite orbiting Earth in space', 
},
];

export const skillGroups = [
  { label: 'Programming languages', items: ['Python', 'Java', 'C', 'SQL'] },
  { label: 'Frameworks & development', items: ['FastAPI', 'Flask', 'React', 'Vite', 'Express.js', 'REST APIs'] },
  { label: 'AI / machine learning', items: ['TensorFlow', 'TensorFlow Lite (INT8 PTQ)', 'Scikit-learn', 'LangChain', 'LangGraph', 'Retrieval-Augmented Generation (RAG)', 'AI Agents', 'Generative AI', 'SHAP'] },
  { label: 'Computer vision', items: ['OpenCV', 'OCR', 'CNN', 'LSTM', 'Document Intelligence'] },
  { label: 'Databases', items: ['ChromaDB', 'SQLite', 'SQLAlchemy', 'MongoDB', 'MySQL'] },
  { label: 'Speech & embedded systems', items: ['Whisper transcription via Groq API', 'Arduino Uno', 'C/C++', 'PySerial'] },
  { label: 'Developer tools', items: ['Git', 'GitHub', 'Linux', 'Jupyter'] },
];



export const experience: Experience[] = [
  {
    year: 'Jun — Aug 2026',
    organisation: 'Avirata Defense Systems',
    location: 'Bengaluru, India',
    role: 'AI-ML Intern',
    description: 'Engineered a production-grade computer vision and LLM pipeline using Python, OpenCV, and OCR to extract wiring-harness entities from scanned aerospace CAD drawings into schema-driven JSON, enabling automated document interpretation and reducing manual effort.',
  },
  {
    year: 'Jun — Jul 2025',
    organisation: 'College Internship Program',
    location: 'Bengaluru, India',
    role: 'Computer Vision & Deep Learning Intern',
    description: 'Engineered a real-time driver drowsiness detection pipeline integrating CNN–LSTM modelling and facial-landmark analysis for eye closure, yawning, and head-pose detection.',
  },
  {
    year: 'Jun — Jul 2024',
    organisation: 'RV University',
    location: 'Bengaluru, India',
    role: 'Research Intern — Space Data Analytics',
    description: 'Analyzed satellite drag and orbital decay using real Two-Line Element datasets. Developed heatmaps and time-series visualizations that surfaced a strong correlation between geomagnetic activity and atmospheric drag, and produced four structured Jupyter notebooks covering preprocessing, exploratory data analysis, feature engineering, and machine learning modelling.',
  },
];

export const achievements: Achievement[] = [
  {
    year: '2026',
    category: 'Achievement',
    title: 'Grand Finalist — The Arch: RAG & Agentic AI Hackathon . IIT Kharagpur ',
    description: 'Selected to participate in the Grand Finale presentation at the Indian Institute of Technology (IIT) Kharagpur, showcasing the project among 5000+ participants.',
  },
  {
    category: 'Achievement',
    title: 'NPTEL Affective Computing — Elite + Gold',
    description: 'Scored 98%, placing in the top 1% nationwide.',
  },
  {
    category: 'Certification',
    title: 'NPTEL Design & Implementation of Human-Computer Interfaces- Elite',
    description: 'Scored 77%',
  },
  {
    category: 'Certification',
    title: 'NPTEL Distributed Systems- Elite',
    description: 'Scored 86%',
  },
  {
    category: 'Certification',
    title: 'Big Data, Hadoop & Spark',
    description: 'IBM.',
  },
];

export const education: Education[] = [
  {
    institution: 'RV University',
    qualification: 'Bachelor of Technology (B.Tech)',
    specialisation: 'Computer Science & Engineering',
    location: 'Bengaluru, India',
    period: '2023 — 2027',
    score: 'CGPA 7.9/10',
  },
  {
    institution: 'VVS Sardar Patel PU College',
    qualification: 'Higher Secondary Education (Grade 12)',
    location: 'Bengaluru',
    period: '2022',
    score: '92%',
  },
  {
    institution: 'RNS Vidyaniketan',
    qualification: 'Secondary Education - Indian Certificate of Secondary Education (ICSE)',
    location: 'Bengaluru',
    period: '2020',
    score: '94.8%',
  },
];

export const socialLinks = {
  linkedin: 'https://www.linkedin.com/in/mithal-p-shetty-5586692a6/',
  github: 'https://github.com/Mithalps',
  email: 'mailto:shettymithal@gmail.com',
};
