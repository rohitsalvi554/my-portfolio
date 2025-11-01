import React from "react";
import profile from "../assets/profile.jpg";

const Home = () => {
  return (
    <section id="home" className="section">
      <img className="profile" src={profile} alt="profile" />
      <h1>Hi, I'm Prathamesh</h1>
      <h2>React Developer | Java | Spring Boot | Web Designer</h2>
    </section>
  );
};

export default Home;
