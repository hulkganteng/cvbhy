import { useState } from 'react';
// Components
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import SEO from './components/SEO';
import AdminModal from './components/AdminModal';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Contact from './sections/Contact';

function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleDataUpdated = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <>
      <SEO />
      <ScrollProgress />
      <Navbar onOpenAdmin={() => setIsAdminOpen(true)} />

      <main className="relative">
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects key={refreshKey} onOpenAdmin={() => setIsAdminOpen(true)} />
        <Contact />
      </main>

      <BackToTop />

      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onDataUpdated={handleDataUpdated}
      />
    </>
  );
}

export default App;
