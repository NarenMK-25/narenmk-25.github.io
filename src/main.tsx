import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import { Header } from "./components/Common";
import { Hero } from "./sections/Hero";
import { About, Experience, Leadership, Awards } from "./sections/Background";
import { Projects, Credentials } from "./sections/Showcase";
import { Contact } from "./sections/Contact";
import "./styles/main.css";
if (navigator.hardwareConcurrency <= 4)
  document.documentElement.classList.add("low");
createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user">
    <a className="skip" href="#about">
      Skip introduction
    </a>
    <Header />
    <main>
      <Hero />
      <div className="wrap">
        <About />
        <Experience />
        <Projects />
        <Leadership />
        <Credentials />
        <Awards />
      </div>
    </main>
    <div className="wrap">
      <Contact />
    </div>
  </MotionConfig>,
);
