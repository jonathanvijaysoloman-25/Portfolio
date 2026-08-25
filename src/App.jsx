import { useState } from "react";

import Navigation from "./components/Navigation";
import Cursor from "./components/Cursor";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Education from "./sections/Education";
import Projects from "./sections/Projects";
import Certifications from "./sections/Certifications";
import Contact from "./sections/Contact";
import Discovery from "./sections/Discovery";

export default function App() {
  const [discoveryOpen, setDiscoveryOpen] = useState(false);

  const openDiscovery = () => {
    setDiscoveryOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeDiscovery = () => {
    setDiscoveryOpen(false);
    document.body.style.overflow = "";
  };

  return (
    <main className="portfolio">
      {/* Navigation */}
      <Navigation onDiscovery={openDiscovery} />

      {/* Custom Cursor */}
      <Cursor />

      {/* Normal Portfolio */}
      <div className="portfolio-content">
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Certifications />
        <Contact />
      </div>

      {/* Discovery Full Screen Overlay */}
      {discoveryOpen && (
        <Discovery onClose={closeDiscovery} />
      )}
    </main>
  );
}