import Nav from './components/Nav';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';
import EmailFallback from './components/EmailFallback';
import { useReveal, useActiveSection } from './hooks/useReveal';
import './App.css';

const SECTION_IDS = ['about', 'skills', 'work', 'journey', 'contact'];

export default function App() {
  useReveal();
  useActiveSection(SECTION_IDS);

  return (
    <div className="page">
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        {/* Certificates section is parked for now — re-add <Certifications /> and the
            nav entry in Nav.jsx once the real certificates are in content.js. */}
        <Contact />
      </main>
      <Footer />
      <EmailFallback />
    </div>
  );
}
