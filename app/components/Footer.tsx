import { profile } from "../contents/profile";
export default function Footer() {
  return (
    <footer className="site-footer">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <span>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>{" "}
        ·{" "}
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>{" "}
        · <a href="#home">Back to top ↑</a>
      </span>
    </footer>
  );
}
