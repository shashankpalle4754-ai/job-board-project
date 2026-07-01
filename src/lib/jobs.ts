export type JobType = "Full-time" | "Part-time" | "Contract" | "Internship";
export type Experience = "Fresher" | "0-1 yrs" | "1-3 yrs" | "3-5 yrs" | "5+ yrs";
export type Category =
  | "Engineering"
  | "Design"
  | "Product"
  | "Marketing"
  | "Data & AI"
  | "Finance"
  | "Sales"
  | "Operations";

export interface Job {
  id: string;
  title: string;
  company: string;
  logoColor?: string;
  location: string;
  remote: boolean;
  type: JobType;
  experience: Experience;
  category: Category;
  salary?: string;
  tags: string[];
  description: string;
  responsibilities: string[];
  requirements: string[];
  postedAt: string;
  applyUrl?: string;
  featured?: boolean;
  openings?: number;
}

const STORAGE_KEY = "naukripath.jobs.v1";

export const seedJobs: Job[] = [
  {
    id: "seed-1",
    title: "Software Development Engineer I",
    company: "Razorpay",
    logoColor: "#0EA5A4",
    location: "Bengaluru, KA",
    remote: true,
    type: "Full-time",
    experience: "0-1 yrs",
    category: "Engineering",
    salary: "₹18 – 26 LPA",
    tags: ["Java", "System Design", "Fintech"],
    description:
      "Join the payments platform team building infrastructure that processes billions of rupees every day. Perfect for a strong new-grad who wants to work on high-scale backend systems.",
    responsibilities: [
      "Build and maintain microservices in Java and Go",
      "Own features end to end — design, review, deploy, monitor",
      "Participate in on-call rotation after 6 months",
    ],
    requirements: [
      "B.Tech / M.Tech in CS or equivalent (2024 / 2025 batch welcome)",
      "Strong fundamentals in DSA and OOP",
      "Comfortable with at least one of Java, Go, or Python",
    ],
    postedAt: "2026-06-29",
    featured: true,
    openings: 12,
  },
  {
    id: "seed-2",
    title: "Product Designer",
    company: "Zomato",
    logoColor: "#E23744",
    location: "Gurugram, HR",
    remote: false,
    type: "Full-time",
    experience: "3-5 yrs",
    category: "Design",
    salary: "₹28 – 42 LPA",
    tags: ["Figma", "Consumer", "Design Systems"],
    description:
      "Own end-to-end design for a core consumer surface used by 90M+ Indians every month. You'll partner with PMs and engineers to ship weekly.",
    responsibilities: [
      "Lead design for one consumer product area",
      "Run user research with restaurant partners and diners",
      "Contribute to the shared design system",
    ],
    requirements: [
      "4+ years of product design experience",
      "Strong portfolio of shipped consumer work",
      "Comfortable working in ambiguous, fast-moving teams",
    ],
    postedAt: "2026-06-27",
    featured: true,
    openings: 2,
  },
  {
    id: "seed-3",
    title: "Data Scientist — Recommendations",
    company: "Flipkart",
    logoColor: "#2874F0",
    location: "Bengaluru, KA",
    remote: true,
    type: "Full-time",
    experience: "1-3 yrs",
    category: "Data & AI",
    salary: "₹22 – 35 LPA",
    tags: ["Python", "ML", "Recsys"],
    description:
      "Build the ranking and recommendation models that power the Flipkart home feed for 400M+ users.",
    responsibilities: [
      "Design and ship ML models to production",
      "Run offline and online experiments",
      "Collaborate with data engineering and product",
    ],
    requirements: [
      "2+ years applied ML experience",
      "Strong Python and SQL",
      "Familiarity with PyTorch or TensorFlow",
    ],
    postedAt: "2026-06-26",
    openings: 4,
  },
  {
    id: "seed-4",
    title: "Frontend Engineering Intern",
    company: "Swiggy",
    logoColor: "#FC8019",
    location: "Bengaluru, KA",
    remote: true,
    type: "Internship",
    experience: "Fresher",
    category: "Engineering",
    salary: "₹60,000 / month",
    tags: ["React", "TypeScript", "6-month"],
    description:
      "Six-month internship on the consumer web team. Work alongside senior engineers on features shipped to millions.",
    responsibilities: [
      "Build production features in React + TypeScript",
      "Write tests and participate in code reviews",
    ],
    requirements: [
      "Pre-final or final year B.Tech / BCA / MCA",
      "Comfortable with JavaScript and React basics",
    ],
    postedAt: "2026-06-25",
    featured: true,
    openings: 8,
  },
  {
    id: "seed-5",
    title: "Growth Marketing Manager",
    company: "CRED",
    logoColor: "#111111",
    location: "Bengaluru, KA",
    remote: false,
    type: "Full-time",
    experience: "3-5 yrs",
    category: "Marketing",
    salary: "₹30 – 45 LPA",
    tags: ["Performance", "Brand", "SEO"],
    description:
      "Own performance marketing across paid channels for a category-defining fintech brand.",
    responsibilities: [
      "Own ₹20cr+ annual marketing budget",
      "Manage agency partners and reporting",
    ],
    requirements: [
      "4+ years in growth at a consumer brand",
      "Comfortable in a numbers-first environment",
    ],
    postedAt: "2026-06-23",
    openings: 1,
  },
  {
    id: "seed-6",
    title: "Backend Engineer",
    company: "Zerodha",
    logoColor: "#387ED1",
    location: "Bengaluru, KA",
    remote: true,
    type: "Full-time",
    experience: "1-3 yrs",
    category: "Engineering",
    salary: "₹20 – 32 LPA",
    tags: ["Go", "Postgres", "Trading"],
    description:
      "Build the systems that power India's largest retail broker. High reliability, high scale, low ego.",
    responsibilities: [
      "Design and build Go services",
      "Work directly with founders on engineering priorities",
    ],
    requirements: [
      "2+ years shipping backend at scale",
      "Comfortable with Postgres and distributed systems",
    ],
    postedAt: "2026-06-22",
    openings: 3,
  },
  {
    id: "seed-7",
    title: "Financial Analyst",
    company: "HDFC Bank",
    logoColor: "#004C8F",
    location: "Mumbai, MH",
    remote: false,
    type: "Full-time",
    experience: "0-1 yrs",
    category: "Finance",
    salary: "₹8 – 12 LPA",
    tags: ["Excel", "Modeling", "Freshers"],
    description:
      "Kickstart your career in banking with the analyst rotation program. 3 rotations across 18 months.",
    responsibilities: [
      "Build financial models and dashboards",
      "Support the corporate banking team",
    ],
    requirements: [
      "MBA / CA / CFA Level 1 (2025 or 2026 batch)",
      "Strong Excel and modeling skills",
    ],
    postedAt: "2026-06-20",
    openings: 25,
  },
  {
    id: "seed-8",
    title: "Product Manager — Payments",
    company: "PhonePe",
    logoColor: "#5F259F",
    location: "Bengaluru, KA",
    remote: true,
    type: "Full-time",
    experience: "5+ yrs",
    category: "Product",
    salary: "₹45 – 70 LPA",
    tags: ["UPI", "0-to-1", "B2C"],
    description:
      "Own a payments 0-to-1 initiative that will roll out to 500M+ UPI users across India.",
    responsibilities: [
      "Define the product vision and roadmap",
      "Lead a pod of 8 engineers and 2 designers",
    ],
    requirements: [
      "6+ years of PM experience, 2+ in payments",
      "Proven track record of shipping consumer products",
    ],
    postedAt: "2026-06-18",
    openings: 1,
  },
  {
    id: "seed-9",
    title: "Business Development — Freshers",
    company: "Byju's",
    logoColor: "#663399",
    location: "Hyderabad, TS",
    remote: false,
    type: "Full-time",
    experience: "Fresher",
    category: "Sales",
    salary: "₹6 – 10 LPA",
    tags: ["B2C Sales", "Freshers Welcome"],
    description:
      "Join a structured 8-week training program and become part of the flagship BDA team.",
    responsibilities: [
      "Consult with parents on learning plans",
      "Own your weekly targets",
    ],
    requirements: [
      "Any graduation (2024 / 2025 / 2026 batch)",
      "Strong communication in English and Hindi",
    ],
    postedAt: "2026-06-15",
    openings: 40,
  },
  {
    id: "seed-10",
    title: "DevOps Engineer",
    company: "TCS Digital",
    logoColor: "#EE3124",
    location: "Pune, MH",
    remote: true,
    type: "Full-time",
    experience: "3-5 yrs",
    category: "Engineering",
    salary: "₹16 – 24 LPA",
    tags: ["AWS", "Kubernetes", "Terraform"],
    description:
      "Own cloud infrastructure for a critical BFSI client. Modern stack, mature engineering culture.",
    responsibilities: [
      "Manage EKS clusters and Terraform modules",
      "Own CI/CD pipelines and monitoring",
    ],
    requirements: [
      "3+ years hands-on DevOps",
      "Strong AWS and Kubernetes",
    ],
    postedAt: "2026-06-12",
    openings: 6,
  },
  {
    id: "seed-11",
    title: "UI/UX Design Intern",
    company: "Meesho",
    logoColor: "#F43397",
    location: "Bengaluru, KA",
    remote: true,
    type: "Internship",
    experience: "Fresher",
    category: "Design",
    salary: "₹45,000 / month",
    tags: ["Figma", "Consumer", "Summer 2026"],
    description:
      "12-week design internship. Work on the seller app used by 15L+ small businesses.",
    responsibilities: [
      "Design flows for the seller Android app",
      "Present work weekly to the design leadership",
    ],
    requirements: [
      "Pre-final year at any design or engineering college",
      "Portfolio required",
    ],
    postedAt: "2026-06-10",
    openings: 5,
  },
  {
    id: "seed-12",
    title: "Operations Manager",
    company: "Dunzo",
    logoColor: "#00D290",
    location: "Bengaluru, KA",
    remote: false,
    type: "Full-time",
    experience: "1-3 yrs",
    category: "Operations",
    salary: "₹14 – 20 LPA",
    tags: ["City Ops", "Logistics"],
    description:
      "Run city operations for one of Bengaluru's largest quick-commerce hubs.",
    responsibilities: [
      "Own delivery TAT and rider experience",
      "Hire and manage a 40+ person ops team",
    ],
    requirements: [
      "2+ years in ops at a consumer / logistics company",
    ],
    postedAt: "2026-06-08",
    openings: 2,
  },
];

export function loadJobs(): Job[] {
  if (typeof window === "undefined") return seedJobs;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const custom: Job[] = raw ? JSON.parse(raw) : [];
    return [...custom, ...seedJobs];
  } catch {
    return seedJobs;
  }
}

export function saveJob(job: Job) {
  if (typeof window === "undefined") return;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  const custom: Job[] = raw ? JSON.parse(raw) : [];
  custom.unshift(job);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(custom));
}

export function findJob(id: string): Job | undefined {
  return loadJobs().find((j) => j.id === id);
}

export function relativeTime(iso: string): string {
  const then = new Date(iso).getTime();
  const now = Date.now();
  const days = Math.max(0, Math.floor((now - then) / (1000 * 60 * 60 * 24)));
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return `${Math.floor(days / 30)}mo ago`;
}
