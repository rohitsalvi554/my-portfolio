
import AOS from "aos";
import "aos/dist/aos.css";
import React, { useEffect, useState } from "react";

import Navbar from "./components/Navbar";

import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Hobbies from "./components/Hobbies";
import Contact from "./components/Contact";
import "./styles.css";

function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }, []);

  return (
    <>
      <Navbar activeSection={activeSection} />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Hobbies />
      <Contact />
    </>
  );
}

export default App;
