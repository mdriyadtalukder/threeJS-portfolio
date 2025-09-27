import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Tech from "./components/Tech";
import Works from "./components/Works";
import Feedbacks from "./components/Feedbacks";
import Contact from "./components/Contact";
import StarsCanvas from "./components/Starts";

const App = () => {
  return (
    <div className="relative z-0 bg-primary">
      <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
        <Navbar></Navbar>
        <Hero></Hero>
      </div>
      <About></About>
      <Experience></Experience>
      <Tech></Tech>
      <Works></Works>
      <Feedbacks></Feedbacks>
      <div className="relative z-0">
        <Contact></Contact>
        <StarsCanvas></StarsCanvas>
      </div>
    </div>
  );
};

export default App;
