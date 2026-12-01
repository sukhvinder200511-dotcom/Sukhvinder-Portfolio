import Baaner from "./components/Baaner";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Skills from "./components/Skills";
import AiTools from "./components/AiTools";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="pt-[72px]">
      <Baaner />
      <Marquee />
      <About />
      <Skills />
      <AiTools />
      <Experience />
      <Projects />
      <Education />
      <Contact />
    </main>
  );
}
