import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Linkedin, Github, Facebook, Instagram, Mail } from 'lucide-react';
import profileImg from '../Mohammed.jpeg';

const Hero = ({ t }) => {
    return (
        <section id="home" className="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '4rem', alignItems: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 style={{ fontSize: '4.5rem', lineHeight: 1.1, marginBottom: '1.5rem' }}>
                        {t.hi} <span className="gradient-text">Mohammed Ramdani</span>
                    </h1>
                    <h2 style={{ fontSize: '2rem', color: 'hsl(var(--muted))', marginBottom: '2rem' }}>
                        {t.title}
                    </h2>
                    <p style={{ fontSize: '1.25rem', color: 'hsl(var(--muted))', marginBottom: '2.5rem', maxWidth: '600px', lineHeight: '1.7' }}>
                        {t.bio}
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
                        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mohamadramdani580@gmail.com&su=Contact%20depuis%20Portfolio" target="_blank" rel="noopener noreferrer" className="btn-social" title="Envoyer un Email (Gmail)">
                            <Mail size={20} />
                        </a>
                        <a href="https://www.linkedin.com/in/mohamed-ramdani-2157b72b6/" target="_blank" rel="noopener noreferrer" className="btn-social" title="LinkedIn">
                            <Linkedin size={20} />
                        </a>
                        <a href="https://github.com/mohamadramdani580-design" target="_blank" rel="noopener noreferrer" className="btn-social" title="GitHub">
                            <Github size={20} />
                        </a>

                        <a href="https://www.instagram.com/ramdani_mohammed10.20?igsh=MTZ4enVsdGdrbjE2Zw==" target="_blank" rel="noopener noreferrer" className="btn-social" title="Instagram">
                            <Instagram size={20} />
                        </a>
                    </div>
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                        <a href="#projects" className="btn btn-primary">
                            {t.viewProjects} <ArrowRight size={20} style={{ marginLeft: '0.6rem' }} />
                        </a>
                        <a href="/CV_Mohammed_Ramdani.docx" download className="btn btn-glass">
                            <Download size={18} style={{ marginRight: '0.6rem' }} /> {t.downloadCV}
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{ position: 'relative' }}
                >
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '120%',
                        height: '120%',
                        background: 'radial-gradient(circle, hsl(var(--primary) / 0.15) 0%, transparent 70%)',
                        zIndex: -1
                    }} />
                    <img
                        src={profileImg}
                        alt="Mohammed Ramdani"
                        style={{
                            width: '100%',
                            borderRadius: '2rem',
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                            border: '1px solid var(--glass-border)'
                        }}
                    />
                </motion.div>
            </div>

            <style>{`
        .btn-social {
            width: 45px;
            height: 45px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 12px;
            background: var(--glass);
            border: 1px solid var(--glass-border);
            color: hsl(var(--foreground));
            transition: all 0.3s ease;
            cursor: pointer;
            text-decoration: none;
        }
        .btn-social:hover {
            background: hsl(var(--primary) / 0.15);
            border-color: hsl(var(--primary));
            color: hsl(var(--primary));
            transform: translateY(-3px);
            box-shadow: 0 10px 20px -10px hsl(var(--primary) / 0.5);
        }
        @media (max-width: 992px) {
          .container { grid-template-columns: 1fr !important; text-align: center; gap: 3rem !important; }
          h1 { font-size: 3rem !important; }
          div[style*="justifyContent: flex-start"] { justify-content: center !important; }
          div[style*="display: flex"] { justify-content: center; }
        }
      `}</style>
        </section>
    );
};

export default Hero;
