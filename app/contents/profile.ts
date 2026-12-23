export const profile = {
  name: "Sweekar Bajimaya",
  roles: ["Backend Developer", "Python & Django", "Ml Enthusiast"],
  email: "itssweekarbajimaya20@outlook.com",
  phone: "+977 9861494202",
  phoneHref: "tel: +9779861494202",
  location: "Kathmandu, Nepal",
  github: "https://github.com/Sweekar-Bajimaya",
  linkedin: "https://www.linkedin.com/in/sweekarbajimaya/",
  cv: "./SweekarBajimaya_CV.pdf",
} as const;

export const skills = [
  "Python",
  "Django",
  "DRF",
  "PostgreSQl",
  "Redis",
  "Pandas",
  "Scikit-learn",
  "TensorFlow",
  "Next.js",
  "Docker",
];

export interface TimelineItem {
  when: string;
  title: string;
  where: string;
  points?: string[];
}

export const timeline: TimelineItem[] = [
  {
    when: "2025 - Present",
    title: "Associate Backend Developer",
    where: "Merojob",
    points: [
      "Built and optimised REST APIs for jobseeker & employer platforms",
      "Improved performance through query optimisation",
      "Collaborated with frontend teams on API integrations",
    ],
  },
  {
    when: "2022 - 2025",
    title: "BSc (Hons) Computer Science",
    where: "Herald College Kathmandu · First Class",
  },
];

export const services = [
  {
    icon: "code",
    title: "API development",
    text: "REST APIs that are documented, predictable and easy for frontend teams to use.",
    items: ["Django & DRF", "Auth & permissions", "Real-time with sockets"],
  },
  {
    icon: "db",
    title: "Database & performance",
    text: "Schema design and query tuning so pages stay fast as the data grows.",
    items: ["PostgreSQL, MongoDB", "Query optimisation", "Redis caching"],
  },
  {
    icon: "chart",
    title: "Data & ML",
    text: "Analysis and models that turn raw data into something you can act on.",
    items: [
      "Pandas, Scikit-learn",
      "Deep learning (TensorFlow)",
      "Clustering & Classification",
    ],
  },
] as const;
