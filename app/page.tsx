import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import PageMotion from "./components/PageMotion";
import PillNav from "./components/PillNav";
import Projects from "./components/Projects";
import Services from "./components/Services";
export default function Home() {
  return (
    <>
      <PillNav />
      <main className="wrap">
        <Hero />
        <About />
        <Projects />
        <Services />
        <Contact />
        <Footer />
      </main>
      <PageMotion />
    </>
  );
}
