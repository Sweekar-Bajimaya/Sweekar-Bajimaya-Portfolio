import { Project } from "../types";

const GITHUB = "https://github.com/Sweekar-Bajimaya";

export const projects: Project[] = [
  {
    title: "ServiceBuddy",
    description: "Full-stack appointment management for service providers.",
    technologies: ["React", "Django", "Redis", "Socket", "MongoDB"],
    githubLink: `${GITHUB}/ServiceBuddy`,
    image: "/projects/Project1.webp",
  },
  {
    title: "Brain Tumor Classification",
    description: "MRI scan classification with a fine-tuned ResNet50.",
    technologies: ["Python", "TensorFlow", "Keras", "ResNet50"],
    githubLink: `${GITHUB}/Brain-Tumor-Classification`,
    image: "/projects/Project2.webp",
  },
  {
    title: "Customer Segmentation",
    description: "K-Means clustering of shoppers by purchasing behaviour.",
    technologies: ["Pandas", "Scikit-learn", "Seaborn"],
    githubLink: `${GITHUB}/Customer-Segmentation-With-K-Means-Clustering`,
    image: "/projects/Project6.webp",
  },
  {
    title: "Movie Recommender",
    description: "Content- and genre-based movie recommendations.",
    technologies: ["Python", "Streamlit", "SerpAPI"],
    githubLink: GITHUB, // TODO: put the real repo URL (it pointed to Brain-Tumor-Classification before)
    image: "/projects/Project5.webp",
  },
  {
    title: "Farmket",
    description: "E-commerce marketplace for farm products.",
    technologies: ["PHP", "MySQL", "JavaScript"],
    githubLink: GITHUB, // TODO: put the real repo URL (it was just https://github.com before)
    image: "/projects/Project4.webp",
  },
];
