import { WorkProject } from "../types";

export const work: WorkProject[] = [
  {
    title: "Merojob",
    url: "https://merojob.com",
    domain: "merojob.com",
    image: "/projects/merojob.webp",
    imageAlt: "Merojob homepage showing live jobs, top employers and top jobs",
    roleLabel: "Backend Developer",
    roleIcon: "db",
    period: "2025 - Present",
    summary:
      "Nepal's jobe portal and a bridge between hiring employers and job seekers since 2009.",
    didTitle: "What I work on",
    did: [
      "Building and optimising REST APIs for the jobseeker and employer platforms",
      "Speeding up slow endpoints through query optimisation",
      "Working with frontend teams to keep API integrations smooth",
    ],
  },
  {
    title: "BetterMe",
    url: "https://betterme.merojob.com",
    domain: "betterme.merojob.com",
    image: "/projects/betterme.webp",
    imageAlt: "BetterMe homepage: 1-on-1 mentorship in AI and Data Science",
    roleLabel: "Full-stack · Admin",
    roleIcon: "code",
    period: "Merojob product",
    summary:
      "An online mentorship platform where people book career, interview and portfolio sessions with verified mentors in Nepal.",
    didTitle: "What I worked on",
    did: [
      "Full-stack development of the admin panel the team uses to run the platform",
      "Admin screens built end to end, from the interface to the APIs behind it",
      "Tools to manage mentors, their services and session bookings",
    ],
  },
];
