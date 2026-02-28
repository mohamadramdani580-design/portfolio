import React from 'react';
import { Mail, Phone, Facebook, Instagram, Linkedin, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = ({ t }) => {
    return (
        <section id="contact" style={{ padding: '6rem 2rem' }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <h2 className="section-title">{t.title.split(' ')[0]} <span className="gradient-text">{t.title.split(' ').slice(1).join(' ')}</span></h2>

                <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                    {/* Phone Container */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="glass"
                        style={{
                            padding: '1.2rem 2.5rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '1rem',
                            marginBottom: '4rem',
                            fontSize: '1.4rem',
                            fontWeight: 600,
                            letterSpacing: '1px'
                        }}
                    >
                        <Phone size={24} style={{ color: 'hsl(var(--primary))' }} />
                        <span>06 24 36 65 55</span>
                    </motion.div>

                    {/* Social Icons Container */}
                    <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        {[
                            { Icon: Mail, href: "https://mail.google.com/mail/?view=cm&fs=1&to=mohamadramdani580@gmail.com&su=Contact%20depuis%20Portfolio", label: "Email" },
                            { Icon: Linkedin, href: "https://www.linkedin.com/in/mohamed-ramdani-2157b72b6/", label: "LinkedIn" },

                            { Icon: Instagram, href: "https://www.instagram.com/ramdani_mohammed10.20?igsh=MTZ4enVsdGdrbjE2Zw==", label: "Instagram" }
                        ].map((social, i) => (
                            <a
                                key={i}
                                href={social.href}
                                target={social.href.startsWith('mailto') ? '_self' : '_blank'}
                                rel="noopener noreferrer"
                                className="social-circle"
                                title={social.label}
                                style={{
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '50%',
                                    background: 'hsl(var(--secondary) / 0.5)',
                                    border: '1px solid var(--glass-border)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'hsl(var(--foreground))',
                                    transition: 'all 0.3s ease',
                                    cursor: 'pointer',
                                    textDecoration: 'none'
                                }}
                            >
                                <social.Icon size={26} />
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                .social-circle:hover {
                    background: hsl(var(--primary) / 0.15);
                    border-color: hsl(var(--primary));
                    color: hsl(var(--primary));
                    transform: translateY(-5px);
                    box-shadow: 0 10px 20px -10px hsl(var(--primary) / 0.5);
                }
            `}</style>
        </section>
    );
};

export default Contact;
