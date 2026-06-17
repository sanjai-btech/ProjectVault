export type Department =
  | "Information Technology"
  | "Computer Science"
  | "AI & Data Science"
  | "Electronics & Communication"
  | "Electrical & Electronics"
  | "Mechanical Engineering"
  | "Civil Engineering";

export const DEPARTMENTS: Department[] = [
  "Information Technology",
  "Computer Science",
  "AI & Data Science",
  "Electronics & Communication",
  "Electrical & Electronics",
  "Mechanical Engineering",
  "Civil Engineering",
];

export const ACADEMIC_YEARS = ["2024-2025", "2023-2024", "2022-2023", "2021-2022"];

export const DOMAINS = [
  "Artificial Intelligence",
  "Machine Learning",
  "Web Development",
  "IoT",
  "Cybersecurity",
  "Cloud Computing",
  "Robotics",
  "Renewable Energy",
  "Embedded Systems",
  "Structural Engineering",
  "Automotive",
  "Healthcare Tech",
];

export const TECHNOLOGIES = [
  "React", "Next.js", "Node.js", "Python", "TensorFlow", "PyTorch",
  "Flutter", "Arduino", "Raspberry Pi", "AWS", "Docker", "MongoDB",
  "PostgreSQL", "MATLAB", "AutoCAD", "SolidWorks", "FPGA", "ESP32",
];

export type Project = {
  id: string;
  title: string;
  department: Department;
  year: string;
  domain: string;
  guide: string;
  teamSize: number;
  status: "Completed" | "Ongoing" | "Awarded";
  abstract: string;
  objectives: string[];
  technologies: string[];
  futureScope: string;
  screenshots: { color: string; label: string }[];
  views: number;
  featured?: boolean;
};

const shots = (labels: string[]) =>
  labels.map((label, i) => ({
    label,
    color: ["#1e2a78", "#e0a82e", "#3b5bdb", "#f4b942", "#0c1a4a"][i % 5],
  }));

export const PROJECTS: Project[] = [
  {
    id: "ai-crop-yield",
    title: "AI-Driven Crop Yield Forecasting Platform",
    department: "AI & Data Science",
    year: "2024-2025",
    domain: "Machine Learning",
    guide: "Dr. R. Karthikeyan",
    teamSize: 4,
    status: "Awarded",
    abstract:
      "An ensemble deep-learning system that combines satellite NDVI imagery, soil sensor telemetry, and regional weather data to predict crop yield with 94% accuracy across five major crops. The platform provides farmers and agronomists with explainable forecasts, sowing-window recommendations, and risk alerts through a multilingual mobile interface.",
    objectives: [
      "Aggregate multi-modal agricultural data into a unified pipeline",
      "Train CNN + LSTM ensemble models for yield prediction",
      "Deliver explainable insights to non-technical farmers",
      "Enable real-time alerts for drought and pest risk",
    ],
    technologies: ["Python", "TensorFlow", "React", "AWS", "PostgreSQL"],
    futureScope:
      "Expand crop coverage to 20+ varieties, integrate drone-based hyperspectral imaging, and partner with state agricultural boards for last-mile deployment.",
    screenshots: shots(["Dashboard", "Forecast View", "Field Map", "Alerts"]),
    views: 1284,
    featured: true,
  },
  {
    id: "smart-grid-monitor",
    title: "Smart Grid Fault Detection using Edge IoT",
    department: "Electrical & Electronics",
    year: "2024-2025",
    domain: "IoT",
    guide: "Prof. S. Anitha",
    teamSize: 3,
    status: "Completed",
    abstract:
      "A distributed edge-computing framework that monitors low-voltage distribution feeders in real time. The system detects arcing faults, voltage sag, and harmonic distortion within 80ms using on-device CNNs, dramatically reducing dependency on centralized SCADA infrastructure.",
    objectives: [
      "Design low-cost ESP32-based sensor nodes",
      "Develop lightweight fault classification model",
      "Implement MQTT mesh for resilient communication",
    ],
    technologies: ["ESP32", "TensorFlow", "Node.js", "MongoDB"],
    futureScope:
      "Integrate with utility SCADA, add renewable injection compensation, and pilot in two semi-urban substations.",
    screenshots: shots(["Topology", "Fault Map", "Sensor", "Trends"]),
    views: 932,
    featured: true,
  },
  {
    id: "med-vision",
    title: "MedVision: Retinal Disease Screening with Vision Transformers",
    department: "Computer Science",
    year: "2024-2025",
    domain: "Healthcare Tech",
    guide: "Dr. M. Priya",
    teamSize: 4,
    status: "Awarded",
    abstract:
      "A vision-transformer based screening tool for diabetic retinopathy, glaucoma, and AMD using fundus photographs. Built with a clinician-in-the-loop annotation workflow and tested across 12,000 anonymized images from partner hospitals.",
    objectives: [
      "Curate balanced multi-disease retinal dataset",
      "Fine-tune ViT-B/16 with attention rollout for explainability",
      "Deliver a HIPAA-aware reporting dashboard",
    ],
    technologies: ["PyTorch", "Python", "Next.js", "Docker"],
    futureScope:
      "Clinical validation, FDA-style audit trail, and edge deployment on portable fundus cameras for rural camps.",
    screenshots: shots(["Upload", "Heatmap", "Report", "History"]),
    views: 1542,
    featured: true,
  },
  {
    id: "campus-nav",
    title: "AR Campus Navigation & Accessibility Assistant",
    department: "Information Technology",
    year: "2023-2024",
    domain: "Web Development",
    guide: "Prof. V. Lakshmi",
    teamSize: 3,
    status: "Completed",
    abstract:
      "An augmented-reality wayfinding app that overlays turn-by-turn directions on a phone camera feed and provides audio cues, ramp-only routes, and Braille-friendly POI descriptions for visually-impaired visitors.",
    objectives: [
      "Build indoor BLE beacon localization",
      "Render AR arrows with WebXR",
      "Provide accessibility-first routing",
    ],
    technologies: ["React", "Flutter", "Node.js"],
    futureScope: "Add multi-language voice navigation and integrate event-driven dynamic routing.",
    screenshots: shots(["AR View", "Map", "Route", "Settings"]),
    views: 612,
  },
  {
    id: "drone-survey",
    title: "Autonomous Drone Swarm for Disaster Survey",
    department: "Electronics & Communication",
    year: "2023-2024",
    domain: "Robotics",
    guide: "Dr. K. Suresh",
    teamSize: 5,
    status: "Completed",
    abstract:
      "A coordinated multi-drone system that performs rapid post-disaster aerial mapping with onboard SLAM, thermal imaging, and a mesh-radio protocol that operates without cellular infrastructure.",
    objectives: [
      "Implement decentralized swarm coordination",
      "Stitch real-time orthomosaic maps",
      "Detect heat signatures of survivors",
    ],
    technologies: ["Raspberry Pi", "Python", "PyTorch", "Arduino"],
    futureScope: "Integrate with NDRF command dashboards and add nighttime LiDAR fusion.",
    screenshots: shots(["Swarm View", "Thermal", "Map", "Telemetry"]),
    views: 1102,
    featured: true,
  },
  {
    id: "secure-vault",
    title: "Zero-Trust Document Vault for Academic Records",
    department: "Computer Science",
    year: "2024-2025",
    domain: "Cybersecurity",
    guide: "Dr. A. Bhaskar",
    teamSize: 3,
    status: "Ongoing",
    abstract:
      "A zero-trust academic credential vault using attribute-based encryption and verifiable credentials, enabling tamper-proof transcript sharing between institutions and recruiters.",
    objectives: [
      "Implement CP-ABE encryption layer",
      "Issue W3C Verifiable Credentials",
      "Build recruiter verification portal",
    ],
    technologies: ["Node.js", "PostgreSQL", "Docker", "AWS"],
    futureScope: "Blockchain anchoring of credential hashes and integration with DigiLocker.",
    screenshots: shots(["Vault", "Issue", "Verify", "Audit"]),
    views: 504,
  },
  {
    id: "ev-bms",
    title: "Battery Management System for Electric Two-Wheelers",
    department: "Electrical & Electronics",
    year: "2023-2024",
    domain: "Renewable Energy",
    guide: "Prof. R. Mohan",
    teamSize: 4,
    status: "Completed",
    abstract:
      "A modular BMS for lithium-ion EV battery packs that performs active cell balancing, SoC/SoH estimation using Kalman filtering, and exposes a CAN bus telemetry API for fleet operators.",
    objectives: [
      "Design 14S balancing circuit",
      "Implement extended Kalman filter",
      "Build fleet telemetry dashboard",
    ],
    technologies: ["FPGA", "MATLAB", "React", "MongoDB"],
    futureScope: "Adapt for solid-state chemistries and add predictive thermal runaway alerts.",
    screenshots: shots(["BMS", "Cells", "Fleet", "Alerts"]),
    views: 720,
  },
  {
    id: "smart-suspension",
    title: "Adaptive Suspension System for Indian Road Conditions",
    department: "Mechanical Engineering",
    year: "2023-2024",
    domain: "Automotive",
    guide: "Dr. P. Ravi",
    teamSize: 4,
    status: "Awarded",
    abstract:
      "A semi-active magnetorheological suspension tuned for the high-frequency surface variations of Indian roads. Achieves 38% improvement in ride comfort index over OEM passive setups in track trials.",
    objectives: [
      "Characterize MR damper response curves",
      "Develop adaptive control algorithm",
      "Validate with instrumented test rig",
    ],
    technologies: ["MATLAB", "SolidWorks", "Arduino"],
    futureScope: "OEM licensing, mass-production cost reduction, and integration with ADAS road preview.",
    screenshots: shots(["CAD", "Rig", "Telemetry", "Comparison"]),
    views: 845,
    featured: true,
  },
  {
    id: "green-concrete",
    title: "Self-Healing Green Concrete with Industrial By-products",
    department: "Civil Engineering",
    year: "2024-2025",
    domain: "Structural Engineering",
    guide: "Dr. N. Geetha",
    teamSize: 3,
    status: "Completed",
    abstract:
      "Development of a sustainable concrete mix incorporating fly ash, GGBS, and bacterial spores that autonomously seal micro-cracks, extending structural life by an estimated 1.6x in accelerated weathering tests.",
    objectives: [
      "Optimize binder replacement ratios",
      "Encapsulate bacillus spores for healing action",
      "Conduct durability and load testing",
    ],
    technologies: ["AutoCAD", "MATLAB"],
    futureScope: "Pilot in coastal infrastructure projects and certification under IS-456 amendments.",
    screenshots: shots(["Mix", "Healing", "Tests", "Report"]),
    views: 488,
  },
  {
    id: "voice-assistant",
    title: "Tamil-First Conversational Assistant for Government Services",
    department: "AI & Data Science",
    year: "2024-2025",
    domain: "Artificial Intelligence",
    guide: "Dr. R. Karthikeyan",
    teamSize: 4,
    status: "Ongoing",
    abstract:
      "A Tamil-language LLM fine-tuned on transliterated civic FAQ datasets that lets citizens query welfare schemes, certificate procedures, and grievance status through voice or text.",
    objectives: [
      "Curate code-mixed Tamil-English corpus",
      "Fine-tune small open LLM with LoRA",
      "Build IVR + WhatsApp bot frontends",
    ],
    technologies: ["Python", "PyTorch", "Next.js", "AWS"],
    futureScope: "Add Kannada and Telugu, integrate with state e-Sevai backend.",
    screenshots: shots(["Chat", "Voice", "Admin", "Analytics"]),
    views: 967,
    featured: true,
  },
  {
    id: "iot-water",
    title: "IoT Water Quality Monitoring for Rural Wells",
    department: "Information Technology",
    year: "2022-2023",
    domain: "IoT",
    guide: "Prof. V. Lakshmi",
    teamSize: 3,
    status: "Completed",
    abstract:
      "Solar-powered sensor nodes that measure pH, turbidity, TDS, and microbial indicators in community wells, transmitting daily reports to panchayat dashboards over LoRaWAN.",
    objectives: ["Design low-power node", "Build LoRa gateway", "Provide simple dashboard"],
    technologies: ["ESP32", "Node.js", "MongoDB"],
    futureScope: "Add automated chlorination triggers and SMS alerts to health workers.",
    screenshots: shots(["Node", "Map", "Trends", "Alerts"]),
    views: 421,
  },
  {
    id: "fpga-vision",
    title: "FPGA-Accelerated Real-Time Object Detection",
    department: "Electronics & Communication",
    year: "2022-2023",
    domain: "Embedded Systems",
    guide: "Dr. K. Suresh",
    teamSize: 3,
    status: "Completed",
    abstract:
      "A YOLOv5-nano model quantized and deployed to a Zynq-7000 FPGA, achieving 45 FPS at 6W — suitable for surveillance and industrial inspection at the edge.",
    objectives: ["Quantize model to INT8", "Implement custom HLS kernels", "Benchmark vs GPU"],
    technologies: ["FPGA", "Python", "PyTorch"],
    futureScope: "Port to newer Versal architecture and add multi-camera fusion.",
    screenshots: shots(["Pipeline", "Live", "Metrics", "Compare"]),
    views: 678,
  },
];

export const STATS = {
  totalProjects: PROJECTS.length * 14 + 7, // realistic looking
  departments: DEPARTMENTS.length,
  guides: 48,
  awards: 23,
};

// Aggregations for analytics
export const projectsPerYear = ACADEMIC_YEARS.map((year) => ({
  year,
  projects:
    {
      "2024-2025": 64,
      "2023-2024": 58,
      "2022-2023": 41,
      "2021-2022": 32,
    }[year] ?? 20,
})).reverse();

export const projectsPerDomain = [
  { domain: "AI / ML", count: 42 },
  { domain: "IoT", count: 31 },
  { domain: "Web", count: 27 },
  { domain: "Robotics", count: 18 },
  { domain: "Security", count: 22 },
  { domain: "Energy", count: 14 },
  { domain: "Civil", count: 11 },
];

export const projectsPerDept = DEPARTMENTS.map((d, i) => ({
  department: d.replace(" Engineering", "").replace(" & ", " & "),
  count: [38, 34, 29, 25, 22, 20, 14][i],
}));

export const innovationTrend = [
  { month: "Jul", filings: 4, awards: 1 },
  { month: "Aug", filings: 6, awards: 2 },
  { month: "Sep", filings: 9, awards: 3 },
  { month: "Oct", filings: 12, awards: 4 },
  { month: "Nov", filings: 14, awards: 5 },
  { month: "Dec", filings: 11, awards: 4 },
  { month: "Jan", filings: 16, awards: 6 },
  { month: "Feb", filings: 19, awards: 7 },
  { month: "Mar", filings: 22, awards: 9 },
];
