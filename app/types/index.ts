export interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubLink: string;
  image: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  issueDate: string;
  credentialURL: string;
}

export interface WorkProject {
  title: string;
  url: string;
  domain: string;
  image: string; // screenshot shown inside the browser frame, e.g. "/projects/merojob.webp"
  imageAlt: string;
  roleLabel: string;
  roleIcon: "db" | "code";
  period: string;
  summary: string;
  didTitle: string;
  did: string[];
}
