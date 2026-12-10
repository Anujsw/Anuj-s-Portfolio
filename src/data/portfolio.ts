export type ProjectCategory = 'All' | 'AI & Vision' | 'Data & SQL' | 'IoT & Hardware';

export type AppRoute =
  | { page: 'home' }
  | { page: 'works' }
  | { page: 'case-study'; slug: string }
  | { page: 'capabilities'; serviceId?: string }
  | { page: 'about' }
  | { page: 'contact' };

export interface ProjectItem {
  id: string;
  index: string;
  category: Exclude<ProjectCategory, 'All'>;
  kind: string;
  title: string;
  subtitle: string;
  duration: string;
  role: string;
  description: string;
  outcome: string;
  tags: string[];
  metricValue: string;
  metricLabel: string;
  theme: 'light' | 'dark' | 'sand';
  highlights: string[];
  architecture: string;
  architectureSteps: string[];
  visualType: 'resume' | 'mask' | 'fault' | 'emotion' | 'bus' | 'home';
  imageUrl?: string;
  imageAlt: string;
  githubUrl: string;
}

export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  description: string;
  longDescription: string;
  visualType: 'vision' | 'ml' | 'data' | 'iot' | 'cloud';
  tools: string[];
  deliverables: string[];
  relatedProjectIds: string[];
}

export interface ProcessItem {
  num: string;
  period: string;
  title: string;
  org: string;
  description: string;
  variant: 'photo-1' | 'dark' | 'kolam' | 'photo-2';
}

export interface ResumeEntry {
  term: string;
  title: string;
  period: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PROFILE = {
  shortName: 'Anuj',
  fullName: 'Anuj Sanjay Wadnere',
  roleTitle: 'AI & Data Science Engineer',
  headlineSubtitle: 'Computer Vision · Data Engineering · IoT Systems',
  email: 'awadnere111@gmail.com',
  github: 'https://github.com/Anujsw',
  linkedin: 'https://www.linkedin.com/in/anuj-wadnere-7b5158197',
  location: 'Chandwad, Nashik · India',
  availability: 'Open to AI/ML & SDE roles',
  availabilityShort: 'Internships & Entry-level · Open now',
  animeHero: '/assets/anuj-anime-hero.png',
  animeAvatar: '/assets/anuj-anime-avatar.png',
  studioPortrait: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_11.04.19_AM_025306d8.jpeg',
  casualPortrait: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_11.04.21_AM_4c903ca3.jpeg',
  primaryCvUrl: '/assets/aistudio/Anuj_Wadnere__cv_851fe48b.pdf',
  secondaryCvUrl: '/assets/aistudio/Anuj_Wadnere_Final_CV.._4c898b9d.pdf',
  copyright: {
    title: 'Intelligent Fault Detection System Using IoT',
    date: '20th May 2025',
    authority: 'Officially registered under the Government of India',
    regNo: '7080/2025-CO/L',
    certNo: 'LD-20250164883',
  },
};

export const TECH_STACK = [
  { name: 'Python', badge: 'Core' },
  { name: 'YOLOv8', badge: 'Vision' },
  { name: 'OpenCV', badge: 'Real-time' },
  { name: 'TensorFlow', badge: 'Deep Learning' },
  { name: 'SQL · MySQL', badge: 'Databases' },
  { name: 'Flask', badge: 'APIs' },
  { name: 'AWS (EC2, S3)', badge: 'Cloud' },
  { name: 'ESP32 · IoT', badge: 'Hardware' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'resume-screening',
    index: '01 / 06',
    category: 'AI & Vision',
    kind: 'SACHI TECH · Intern Project',
    title: 'Resume Screening',
    subtitle: 'AI-Powered Resume Screening & Placement Prediction System',
    duration: 'Jan 2026 – Feb 2026',
    role: 'AI / Software Intern',
    description:
      'Built an end-to-end machine learning pipeline for automated resume screening and placement prediction—handling text preprocessing, model training, evaluation, and live Flask deployment backed by SQL.',
    outcome:
      'Delivered a working Flask inference app capable of scoring candidate fit and placement readiness from parsed resume attributes in real time.',
    tags: ['Python', 'Scikit-learn', 'Pandas & NumPy', 'Flask', 'SQL'],
    metricValue: 'Flask',
    metricLabel: 'deployed end-to-end ML screening pipeline',
    theme: 'light',
    highlights: [
      'Automated feature extraction and structured text preprocessing using Pandas and NumPy.',
      'Trained and benchmarked classification models in Scikit-learn for placement readiness scoring.',
      'Exposed real-time inference and candidate tracking through a Flask web service with SQL storage.',
    ],
    architecture:
      'PDF/Text Parser → Feature Pipeline (Pandas/NumPy) → Scikit-learn Classifier → Flask REST & SQL Store',
    architectureSteps: [
      'Resume Text Ingestion',
      'Pandas & NumPy Cleaning',
      'Scikit-learn Scoring',
      'Flask API & SQL Log',
    ],
    visualType: 'resume',
    imageUrl: '/src/assets/images/project_resume_screening_1796883557140.jpg',
    imageAlt: 'Laptop displaying Python Flask ML candidate screening dashboard on wooden desk',
    githubUrl: 'https://github.com/Anujsw',
  },
  {
    id: 'face-mask-detection',
    index: '02 / 06',
    category: 'AI & Vision',
    kind: 'Computer Vision',
    title: 'Mask Detection',
    subtitle: 'Face Mask Detection System using AI-Powered Camera',
    duration: 'Oct 2025 – Nov 2025',
    role: 'AI Developer',
    description:
      'Developed a real-time computer vision pipeline classifying people as Masked or Unmasked. Custom-trained YOLOv8 weights render live green and red bounding boxes with confidence scores over webcam or external AI camera feeds.',
    outcome:
      'Achieved smooth real-time multi-face classification across varying indoor lighting conditions and live camera streams.',
    tags: ['YOLOv8', 'OpenCV', 'TensorFlow', 'Python', 'Live Camera'],
    metricValue: 'YOLOv8',
    metricLabel: 'real-time bounding boxes & confidence scores',
    theme: 'dark',
    highlights: [
      'Custom-trained YOLOv8 object detector tuned for occluded and varied lighting camera angles.',
      'Zero-lag OpenCV frame capture supporting both built-in webcams and external AI camera modules.',
      'Color-coded green (Masked) and red (Unmasked) bounding overlays with live confidence readout.',
    ],
    architecture:
      'Camera Feed → OpenCV Frame Buffer → Custom YOLOv8 Inference → Annotated Bounding Box Overlay',
    architectureSteps: [
      'AI Camera / Webcam',
      'OpenCV Frame Stream',
      'YOLOv8 Weights Inference',
      'Green / Red Overlay',
    ],
    visualType: 'mask',
    imageUrl: '/src/assets/images/project_face_mask_1796883558504.jpg',
    imageAlt: 'AI smart camera module beside desktop monitor running live YOLOv8 face mask detection',
    githubUrl: 'https://github.com/Anujsw',
  },
  {
    id: 'fault-detection',
    index: '03 / 06',
    category: 'IoT & Hardware',
    kind: 'Govt. of India Copyright',
    title: 'Fault Detection',
    subtitle: 'Intelligent Fault Detection System Using IoT',
    duration: 'Mar 2025 – Apr 2025 · Copyright May 2025',
    role: 'Team Leader & Copyright Owner',
    description:
      'Designed and registered an automated electrical fault monitoring system using ESP32, Arduino Nano, ZMPT101B voltage and DHT11 temperature sensors with an I2C LCD display for industrial, pharmaceutical, and domestic circuits.',
    outcome:
      'Officially registered under the Government of India Copyright Office (Reg. No. 7080/2025-CO/L, Certificate No. LD-20250164883).',
    tags: ['ESP32 & Arduino', 'ZMPT101B', 'DHT11', 'I2C LCD', 'C / C++'],
    metricValue: '7080',
    metricLabel: 'Copyright Reg. 7080/2025-CO/L · Govt. of India',
    theme: 'light',
    highlights: [
      'Detects voltage drops, wire disconnects, thermal spikes, and air-quality irregularities in real time.',
      'Officially registered copyright under the Government of India (Certificate No: LD-20250164883).',
      'Built resilient embedded firmware in C/C++ with instant I2C LCD diagnostics for field operators.',
    ],
    architecture:
      'ZMPT101B + DHT11 Sensors → ESP32 / Arduino Nano ADC → Fault Threshold Logic → I2C LCD & Telemetry Alert',
    architectureSteps: [
      'ZMPT101B + DHT11 Sense',
      'ESP32 & Nano ADC Read',
      'Fault Threshold Engine',
      'I2C LCD Diagnostic Out',
    ],
    visualType: 'fault',
    imageUrl: '/src/assets/images/project_fault_detection_1796883559100.jpg',
    imageAlt: 'ESP32 and Arduino Nano circuit wired to ZMPT101B voltage sensor, DHT11, and glowing I2C LCD display',
    githubUrl: 'https://github.com/Anujsw',
  },
  {
    id: 'emotion-detection',
    index: '04 / 06',
    category: 'AI & Vision',
    kind: 'Deep Learning Mini Project',
    title: 'Emotion AI',
    subtitle: 'CNN-Based Facial Emotion Detection System',
    duration: 'Apr 2025 – Apr 2026',
    role: 'AI / Deep Learning Developer',
    description:
      'Architected a Convolutional Neural Network in TensorFlow, Keras, and PyTorch for real-time facial emotion classification from live OpenCV video streams, paired with Matplotlib training diagnostics.',
    outcome:
      'Built a clean deep-learning inference loop that classifies live facial expressions with real-time softmax probability visualization.',
    tags: ['CNN', 'TensorFlow', 'Keras & PyTorch', 'OpenCV', 'Matplotlib'],
    metricValue: 'CNN',
    metricLabel: 'real-time facial expression classification',
    theme: 'sand',
    highlights: [
      'Multi-layer CNN trained on facial expression datasets with normalization and data augmentation.',
      'Real-time OpenCV face ROI extraction feeding live softmax emotion class probabilities.',
      'Evaluated model convergence and confusion matrices using NumPy and Matplotlib.',
    ],
    architecture:
      'OpenCV Face ROI → Grayscale Normalization → Multi-Layer CNN (TensorFlow/Keras) → Live Emotion Class',
    architectureSteps: [
      'OpenCV Face Capture',
      'ROI Crop & Normalize',
      'Multi-Layer CNN',
      'Softmax Class Display',
    ],
    visualType: 'emotion',
    imageUrl: '/src/assets/images/project_emotion_ai_1796883560565.jpg',
    imageAlt: 'AI engineering workstation running CNN facial expression landmark detection and training graphs',
    githubUrl: 'https://github.com/Anujsw',
  },
  {
    id: 'bus-route-finder',
    index: '05 / 06',
    category: 'Data & SQL',
    kind: 'Database Engineering',
    title: 'Bus Route Finder',
    subtitle: 'Bus Route Finder System using SQL',
    duration: 'Oct 2025 – Nov 2025',
    role: 'Database Developer',
    description:
      'Engineered a relational transit database storing route numbers, stops, timings, and destination data. Designed normalized ER schemas and optimized SQL queries to retrieve optimal connections between locations efficiently.',
    outcome:
      'Eliminated redundant route scanning with 3NF relational tables, foreign-key integrity, and indexed multi-stop lookup queries.',
    tags: ['MySQL', 'SQL Queries', 'ER Modeling', 'Database Design'],
    metricValue: 'SQL',
    metricLabel: 'normalized ER schema & fast route queries',
    theme: 'light',
    highlights: [
      'Normalized Entity-Relationship schema separating routes, stop sequences, schedules, and hubs.',
      'Indexed multi-table joins and transfer queries for low-latency origin-to-destination lookup.',
      'Structured integrity constraints ensuring consistent stop ordering and timetable validation.',
    ],
    architecture: 'ER Schema (Routes, Stops, Schedules) → Indexed Joins → Optimized SQL Route Lookup',
    architectureSteps: [
      '3NF ER Modeling',
      'Routes & Stops Tables',
      'Composite Indexing',
      'Optimal Path Query',
    ],
    visualType: 'bus',
    imageUrl: '/src/assets/images/project_bus_route_1796883558451.jpg',
    imageAlt: 'Transit operations workstation displaying MySQL bus route network graphs overlooking a modern bus station',
    githubUrl: 'https://github.com/Anujsw',
  },
  {
    id: 'home-automation',
    index: '06 / 06',
    category: 'IoT & Hardware',
    kind: 'IoT Automation',
    title: 'Home Automation',
    subtitle: 'Bluetooth & Sensor-Driven Smart Home System',
    duration: 'Mar 2024 – Apr 2024',
    role: 'Team Leader',
    description:
      'Led a team developing a wireless smart home automation controller with Arduino Uno, HC-05 Bluetooth, relay modules, and ambient/presence sensors for automated lighting and appliance control.',
    outcome:
      'Unified mobile Bluetooth manual overrides with automated ambient-light and room-presence relay switching.',
    tags: ['Arduino Uno', 'HC-05 Bluetooth', 'C / C++', 'Relays & Sensors'],
    metricValue: 'HC-05',
    metricLabel: 'wireless appliance & ambient light control',
    theme: 'light',
    highlights: [
      'Dual-mode switching: wireless Bluetooth smartphone control paired with automatic ambient/presence triggers.',
      'Interfaced Arduino Uno with multi-channel relays, transistors, and safety isolation.',
      'Coordinated hardware prototyping, firmware debugging, and live circuit testing as Team Leader.',
    ],
    architecture:
      'HC-05 Bluetooth + Presence Sensors → Arduino Uno Controller → Transistor Driver → AC/DC Relay Array',
    architectureSteps: [
      'HC-05 + Light/Motion',
      'Arduino Uno Logic',
      'Transistor Stage',
      'Multi-Relay Control',
    ],
    visualType: 'home',
    imageAlt: 'Arduino Uno, HC-05 Bluetooth module, and dual-channel relay smart home controller schematic',
    githubUrl: 'https://github.com/Anujsw',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'computer-vision',
    num: '01',
    title: 'Computer Vision',
    description:
      'Real-time object detection and facial classification pipelines built with YOLOv8, OpenCV, and TensorFlow.',
    longDescription:
      'From custom dataset curation and anchor tuning to live multi-frame OpenCV inference, I engineer low-latency vision pipelines ready for webcam and edge camera streams.',
    visualType: 'vision',
    tools: ['YOLOv8', 'OpenCV', 'TensorFlow', 'Webcam / AI Camera'],
    deliverables: [
      'Custom-trained object & face detection weights',
      'Real-time annotated video frame processing',
      'Confidence thresholding & live telemetry overlays',
    ],
    relatedProjectIds: ['face-mask-detection', 'emotion-detection'],
  },
  {
    id: 'machine-learning',
    num: '02',
    title: 'Machine Learning',
    description:
      'Predictive modeling, CNN deep learning, data preprocessing, and live Flask deployment with Scikit-learn and PyTorch.',
    longDescription:
      'End-to-end modeling from structured Pandas preprocessing and feature engineering through Scikit-learn, Keras, and PyTorch model evaluation deployed behind Flask REST endpoints.',
    visualType: 'ml',
    tools: ['Scikit-learn', 'PyTorch', 'Keras', 'Pandas & NumPy', 'Flask'],
    deliverables: [
      'Clean feature extraction & training pipelines',
      'Classification & deep CNN architectures',
      'Production-ready Flask prediction APIs',
    ],
    relatedProjectIds: ['resume-screening', 'emotion-detection'],
  },
  {
    id: 'data-engineering',
    num: '03',
    title: 'Data Engineering',
    description:
      'Python scripting, ETL/ELT workflows, data validation, ER modeling, and optimized MySQL query operations.',
    longDescription:
      'Hands-on Data Engineering experience from Source Code Technology Pvt. Ltd.—writing reliable Python scripts, normalized MySQL ER schemas, validation gates, and indexed query plans.',
    visualType: 'data',
    tools: ['Python', 'SQL (MySQL)', 'ETL / ELT', 'ER Modeling'],
    deliverables: [
      'Automated Python ETL & data validation scripts',
      'Normalized 3NF relational database schemas',
      'High-speed indexed multi-table SQL lookups',
    ],
    relatedProjectIds: ['bus-route-finder', 'resume-screening'],
  },
  {
    id: 'iot-embedded',
    num: '04',
    title: 'IoT & Embedded',
    description:
      'Automated fault detection and smart control systems engineered with ESP32, Arduino, and industrial sensors.',
    longDescription:
      'Hardware-software co-design bridging voltage/thermal sensors (ZMPT101B, DHT11), ESP32/Arduino firmware in C/C++, I2C LCD readouts, and wireless HC-05 Bluetooth control.',
    visualType: 'iot',
    tools: ['ESP32', 'Arduino Nano/Uno', 'ZMPT101B', 'DHT11', 'C / C++'],
    deliverables: [
      'Real-time electrical fault & thermal detection',
      'Sensor calibration & hardware relay protection',
      'Copyrighted embedded system architectures',
    ],
    relatedProjectIds: ['fault-detection', 'home-automation'],
  },
  {
    id: 'cloud-web',
    num: '05',
    title: 'Cloud & Web',
    description:
      'AWS foundations (EC2, S3, IAM), Linux and Git workflows, plus Android and responsive web development.',
    longDescription:
      'Cloud deployment foundations on AWS (EC2, S3, IAM) paired with Linux/Git workflows and mobile/web UI craft developed during my Google Developers (AICTE) internship.',
    visualType: 'cloud',
    tools: ['AWS EC2/S3/IAM', 'Linux', 'Git', 'Android & Web'],
    deliverables: [
      'Cloud compute, storage & IAM setup on AWS',
      'Clean Android lifecycle & responsive web UIs',
      'Version-controlled Linux deployment pipelines',
    ],
    relatedProjectIds: ['resume-screening', 'bus-route-finder'],
  },
];

export const PROCESS_CARDS: ProcessItem[] = [
  {
    num: '01',
    period: 'Apr 2026 – Sep 2026',
    title: 'Data Engineering',
    org: 'Source Code Technology Pvt. Ltd.',
    description:
      'Python scripting, SQL queries, and data processing tasks supporting ETL/ELT workflows, data validation, and database operations.',
    variant: 'photo-1',
  },
  {
    num: '02',
    period: 'Jan 2026 – Feb 2026',
    title: 'AI / Software',
    org: 'SACHI TECH',
    description:
      'Model development, testing, and debugging for Python AI/ML workloads—shipping an AI Resume Screening & Placement Prediction app.',
    variant: 'dark',
  },
  {
    num: '03',
    period: '20th May 2025',
    title: 'Copyrighted',
    org: 'Government of India · Reg. 7080/2025-CO/L',
    description:
      'Copyright owner for Intelligent Fault Detection System Using IoT (ESP32, ZMPT101B, DHT11), recognized for innovation and originality.',
    variant: 'kolam',
  },
  {
    num: '04',
    period: 'Jul 2024 – Sep 2024',
    title: 'Android & Web',
    org: 'Google Developers (via AICTE)',
    description:
      'Built Android applications and web projects focused on clean UI design, app lifecycle management, and engineering best practices.',
    variant: 'photo-2',
  },
];

export const RESUME_ENTRIES: ResumeEntry[] = [
  {
    term: 'Now',
    title: 'Data Engineering Intern, Source Code Technology Pvt. Ltd.',
    period: 'Apr 2026 – Sep 2026',
    description:
      'Worked on Python scripting, SQL queries, and data processing tasks. Assisted with ETL/ELT workflows, data validation, and database operations.',
  },
  {
    term: 'Before',
    title: 'AI / Software Intern, SACHI TECH',
    period: 'Jan 2026 – Feb 2026',
    description:
      'Developed, tested, and debugged Python ML workflows including an AI-Powered Resume Screening & Placement Prediction System deployed with Flask and SQL.',
  },
  {
    term: 'Earlier',
    title: 'Android & Web Dev Intern, Google Developers (AICTE)',
    period: 'Jul 2024 – Sep 2024',
    description:
      'Built Android apps and foundational web projects, focusing on UI design, component lifecycle, and clean development workflows.',
  },
  {
    term: 'Education',
    title: 'B.E., Artificial Intelligence & Data Science',
    period: 'Jun 2023 – Present',
    description:
      'SNJB KBJ College of Engineering, Chandwad (Nashik) · Savitribai Phule Pune University, Pune.',
  },
  {
    term: 'Copyright',
    title: 'Intelligent Fault Detection System Using IoT',
    period: '20th May 2025',
    description:
      'Officially registered under the Government of India · Reg No: 7080/2025-CO/L · Certificate No: LD-20250164883.',
  },
];

export const RESUME_TOOLS = [
  'Python',
  'C++',
  'SQL (MySQL)',
  'YOLOv8',
  'OpenCV',
  'TensorFlow',
  'Keras',
  'PyTorch',
  'Scikit-learn',
  'Pandas & NumPy',
  'Flask',
  'AWS (EC2, S3, IAM)',
  'ESP32 & Arduino',
  'Git & Linux',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What roles are you actively seeking right now?',
    answer:
      'I am actively seeking entry-level roles or internships in AI/ML, Computer Vision, Data Engineering, or Software Development where I can apply Python, SQL, deep learning, and problem-solving in production.',
  },
  {
    question: 'What hands-on Computer Vision and AI/ML systems have you built?',
    answer:
      'I have developed a real-time Face Mask Detection System using custom-trained YOLOv8 and OpenCV, a CNN-based Facial Emotion Detection System in TensorFlow/Keras/PyTorch, and an AI Resume Screening & Placement Prediction app deployed with Flask.',
  },
  {
    question: 'Tell me about your Government of India copyright achievement.',
    answer:
      'On 20th May 2025, I received official copyright registration (Reg. No: 7080/2025-CO/L, Certificate No: LD-20250164883) for my Intelligent Fault Detection System Using IoT—an automated electrical fault monitor built with ESP32, ZMPT101B, DHT11, and an I2C LCD.',
  },
  {
    question: 'What did you work on during your Data Engineering and AI internships?',
    answer:
      'At Source Code Technology Pvt. Ltd., I worked on Python scripting, SQL queries, ETL/ELT workflows, data validation, and database operations. At SACHI TECH, I assisted in ML model development, testing, debugging, and built a Flask placement prediction app.',
  },
  {
    question: 'Which cloud, database, and backend technologies do you work with?',
    answer:
      'My stack spans Python and C++, MySQL and relational ER modeling, Flask for ML APIs, AWS core services (EC2, S3, IAM), plus Linux, Git, and VS Code for development workflows.',
  },
  {
    question: 'How can recruiters or engineering teams reach you?',
    answer:
      'You can email me directly at awadnere111@gmail.com or connect via GitHub (github.com/Anujsw) and LinkedIn. Both of my CVs are also available to view or download right on the About & Résumé page.',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & Vision',
  'Data & SQL',
  'IoT & Hardware',
];

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

export function toDevanagari(input: string): string {
  return input.replace(/\d/g, (digit) => DEVANAGARI_DIGITS[Number(digit)] ?? digit);
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
): ProjectItem[] {
  if (category === 'All') return projects;
  return projects.filter((project) => project.category === category);
}

export function splitWordsWithIndex(text: string): { word: string; index: number }[] {
  return text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word, index) => ({ word, index }));
}

export function parseRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '') return { page: 'home' };
  if (clean === '/works') return { page: 'works' };
  if (clean.startsWith('/works/')) {
    const slug = clean.slice('/works/'.length);
    const exists = PROJECTS.some((p) => p.id === slug);
    if (exists) return { page: 'case-study', slug };
    return { page: 'works' };
  }
  if (clean === '/capabilities') return { page: 'capabilities' };
  if (clean.startsWith('/capabilities/')) {
    const serviceId = clean.slice('/capabilities/'.length);
    return { page: 'capabilities', serviceId };
  }
  if (clean === '/about' || clean === '/resume') return { page: 'about' };
  if (clean === '/contact') return { page: 'contact' };
  return { page: 'home' };
}
