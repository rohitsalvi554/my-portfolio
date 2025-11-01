import React from "react";

const Navbar = ({ activeSection }) => {
  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav>
      <a className={activeSection === "home" ? "active" : ""} onClick={() => scrollToSection("home")}>Home</a>
      <a className={activeSection === "about" ? "active" : ""} onClick={() => scrollToSection("about")}>About</a>
      <a className={activeSection === "skills" ? "active" : ""} onClick={() => scrollToSection("skills")}>Skills</a>
      <a className={activeSection === "projects" ? "active" : ""} onClick={() => scrollToSection("projects")}>Projects</a>
      <a className={activeSection === "education" ? "active" : ""} onClick={() => scrollToSection("education")}>Education</a>
      <a className={activeSection === "hobbies" ? "active" : ""} onClick={() => scrollToSection("hobbies")}>Hobbies</a>
      <a className={activeSection === "contact" ? "active" : ""} onClick={() => scrollToSection("contact")}>Contact</a>
    </nav>
  );
};

export default Navbar;
