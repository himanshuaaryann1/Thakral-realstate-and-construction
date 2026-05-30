import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProjectsGallery from './components/ProjectsGallery';
import WhyChooseUs from './components/WhyChooseUs';
import ProcessTimeline from './components/ProcessTimeline';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Loader from './components/Loader';
import FloatingButtons from './components/FloatingButtons';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Defensive removal and observation to block any injected Arena elements
  useEffect(() => {
    const selector = 'iframe[src*="arena" i], [class*="arena" i], [id*="arena" i]';

    function removeMatches(root: ParentNode = document) {
      try {
        const matches = Array.from(root.querySelectorAll(selector));
        matches.forEach((el) => {
          if (el instanceof HTMLElement || el instanceof HTMLIFrameElement) {
            el.remove();
          }
        });
      } catch (e) {
        // ignore malformed selectors in older browsers
      }
    }

    // remove any existing matches immediately
    removeMatches(document);

    // observe future DOM insertions to remove injected elements
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'childList' && m.addedNodes.length) {
          m.addedNodes.forEach((node) => {
            if (node instanceof Element) {
              if (node.matches && (node as Element).matches(selector)) {
                node.remove();
                return;
              }
              // also scan subtree
              removeMatches(node as ParentNode);
            }
          });
        }
        if (m.type === 'attributes' && m.target instanceof Element) {
          const t = m.target as Element;
          if (t.matches && t.matches(selector)) t.remove();
        }
      }
    });

    observer.observe(document.documentElement || document, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['id', 'class', 'src'],
    });

    return () => observer.disconnect();
  }, []);

  // Intersection observer for fade-up elements
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
    );
    const elements = document.querySelectorAll('.fade-up, .fade-in');
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loading]);

  return (
    <>
      <Loader hidden={!loading} />
      <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.5s ease' }}>
        <Navbar scrolled={scrolled} />
        <Hero />
        <AboutSection />
        <ServicesSection />
        <ProjectsGallery />
        <WhyChooseUs />
        <ProcessTimeline />
        <Testimonials />
        <ContactSection />
        <Footer />
        <FloatingButtons />
      </div>
    </>
  );
}
