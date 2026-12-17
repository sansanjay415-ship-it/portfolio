export interface SkillCategory {
  id: string;
  name: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  /**
   * Replace empty string with your actual GitHub repository URL once published.
   * Example: "https://github.com/24cs183-dev/house-price-prediction"
   */
  repoUrl: string;
  domain: string;
}

export interface InternshipItem {
  id: string;
  position: string;
  organization: string;
  duration: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  organization: string;
  completionDate: string;
  certificateUrl: string;
  isPlaceholder?: boolean;
}

export interface NccValue {
  title: string;
  summary: string;
}

export const PORTFOLIO_CONFIG = {
  /**
   * Optional form endpoint (e.g. Formspree "https://formspree.io/f/your-id" or Web3Forms).
   * Leave empty if no email delivery service is configured yet.
   */
  contactEndpoint: "",
};

export const PERSONAL_INFO = {
  name: "Sanjay C",
  headlineName: "SANJAY C",
  title: "Data Science Enthusiast | Computer Science Engineering Student",
  heroBio:
    "I am passionate about technology, data science and cybersecurity. I enjoy exploring new technologies, developing projects and continuously improving my technical skills.",
  aboutBio:
    "I am Sanjay C, a Computer Science and Engineering student at KPR Institute of Engineering and Technology. I am interested in Data Science, Python programming, data visualization and cybersecurity. I continuously work on improving my technical knowledge through academic learning, internships and practical projects. I also have experience in NCC, which has helped me develop discipline, teamwork and leadership.",
  college: "KPR Institute of Engineering and Technology",
  degreeShort: "B.E. Computer Science and Engineering",
  degreeFull: "Bachelor of Engineering – Computer Science and Engineering",
  academicPeriod: "2024–2028",
  cgpa: "6.8",
  email: "sansanjay415@gmail.com",
  phone: "+91 9585333186",
  phoneHref: "tel:+919585333186",
  linkedin: "https://www.linkedin.com/in/sanjay-c-347679331",
  github: "https://github.com/24cs183-dev",
  languages: ["Tamil", "English", "Hindi"],
  profilePhoto: "/assets/aistudio/WhatsApp_Image_2026-12-15_at_5.57.10_PM_94210c95.jpeg",
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    name: "Programming",
    items: ["Python", "C"],
  },
  {
    id: "data-science",
    name: "Data Science",
    items: [
      "Data Analysis",
      "Exploratory Data Analysis",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Feature Engineering",
    ],
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    items: ["Classification", "Regression", "Prediction Models"],
  },
  {
    id: "data-visualization",
    name: "Data Visualization",
    items: ["Power BI", "Data Visualization"],
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    items: [
      "Ethical Hacking Fundamentals",
      "John the Ripper",
      "Hashcat",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "house-price-prediction",
    title: "House Price Prediction",
    description:
      "A machine learning project that predicts house prices using relevant property features and data analysis.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    image: "/src/assets/images/project_house_price_1797415357542.jpg",
    imageAlt:
      "Architectural wireframe and 3D regression data surface illustration for House Price Prediction",
    repoUrl: "",
    domain: "Machine Learning · Regression",
  },
  {
    id: "customer-purchase-prediction",
    title: "Customer Purchase Prediction",
    description:
      "A data science project that analyzes customer information and predicts purchase behaviour using machine learning.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    image: "/src/assets/images/project_customer_purchase_1797415357988.jpg",
    imageAlt:
      "Customer segmentation clusters and predictive pathway visualization for Customer Purchase Prediction",
    repoUrl: "",
    domain: "Data Science · Classification",
  },
  {
    id: "ethical-hacking-password-audit",
    title: "Ethical Hacking – Crack Weak Passwords",
    description:
      "An educational cybersecurity project demonstrating why weak passwords are vulnerable and the importance of strong password security.",
    technologies: ["Ethical Hacking", "John the Ripper", "Hashcat"],
    image: "/src/assets/images/project_password_security_1797415358544.jpg",
    imageAlt:
      "Metallic cryptographic lock and laser verification beam illustration for Ethical Hacking password security project",
    repoUrl: "",
    domain: "Cybersecurity · Password Security",
  },
];

export const INTERNSHIPS: InternshipItem[] = [
  {
    id: "techvolt-data-science",
    position: "Data Science Intern",
    organization: "Techvolt Software",
    duration: "24 December – 17 January",
  },
  {
    id: "appin-ethical-hacking",
    position: "Ethical Hacking Intern",
    organization: "Appin Technology",
    duration: "19 May – 02 June",
  },
];

export const INITIAL_CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-slot-1",
    title: "Certificate Title (Editable Placeholder)",
    organization: "Issuing Organization",
    completionDate: "Completion Date",
    certificateUrl: "",
    isPlaceholder: true,
  },
  {
    id: "cert-slot-2",
    title: "Certificate Title (Editable Placeholder)",
    organization: "Issuing Organization",
    completionDate: "Completion Date",
    certificateUrl: "",
    isPlaceholder: true,
  },
  {
    id: "cert-slot-3",
    title: "Certificate Title (Editable Placeholder)",
    organization: "Issuing Organization",
    completionDate: "Completion Date",
    certificateUrl: "",
    isPlaceholder: true,
  },
];

export const NCC_VALUES: NccValue[] = [
  {
    title: "Discipline",
    summary: "Consistent personal standards, punctuality, and composure under pressure.",
  },
  {
    title: "Leadership",
    summary: "Guiding peers with clarity, accountability, and decisive coordination.",
  },
  {
    title: "Teamwork",
    summary: "Collaborating seamlessly across drills and shared unit responsibilities.",
  },
  {
    title: "Responsibility",
    summary: "Owning duties reliably from preparation through execution.",
  },
  {
    title: "Patriotism",
    summary: "Respect for national values, civic duty, and naval heritage.",
  },
  {
    title: "Service mindset",
    summary: "Commitment to contributing constructively to community and peers.",
  },
];

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "ncc", label: "NCC" },
  { id: "contact", label: "Contact" },
];
