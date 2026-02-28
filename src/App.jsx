import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollButton from './components/ScrollButton';
import { motion, AnimatePresence } from 'framer-motion';
import { translations } from './utils/translations';

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'fr');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('lang', lang);
  }, [lang]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  const toggleLang = () => setLang(prev => prev === 'fr' ? 'en' : 'fr');

  const t = translations[lang];

  return (
    <AnimatePresence>
      <div className="app">
        <Navbar theme={theme} toggleTheme={toggleTheme} lang={lang} toggleLang={toggleLang} t={t.nav} />
        <main>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Hero t={t.hero} />

            <section id="about" style={{ backgroundColor: 'hsl(var(--secondary) / 0.5)' }}>
              <div className="container" style={{ textAlign: 'center' }}>
                <h2 className="section-title">{t.about.title.split(' ')[0]} <span className="gradient-text">{t.about.title.split(' ').slice(1).join(' ')}</span></h2>
                <p style={{
                  fontSize: '1.2rem',
                  color: 'hsl(var(--muted))',
                  maxWidth: '800px',
                  margin: '0 auto',
                  lineHeight: '1.8'
                }}>
                  {t.about.content}
                </p>
              </div>
            </section>

            <Skills />
            <Experience t={t.experience} />
            <Projects />
            <Contact t={t.contact} />
          </motion.div>
        </main>
        <Footer />
        <ScrollButton />

        <style>{`
          .app {
            background-color: hsl(var(--background));
            min-height: 100vh;
          }
        `}</style>
      </div>
    </AnimatePresence>
  );
}

export default App;
