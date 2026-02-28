import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const Experience = ({ t }) => {
    const experiences = [
        {
            title: "Développeur Full Stack ",
            company: "ENTSI",
            period: "2025 - 2026",
            description: "Conception et developpement Full-Stack d'applications web ",
            type: "education"
        },
        {
            title: "Développeur Full Stack",
            company: "ENTSI",
            period: "2025 - 2026",
            description: "Conception et developpement Full-Stack d'applications web",
            type: "work"
        }

    ];

    return (
        <section id="experience" style={{ backgroundColor: 'hsl(var(--secondary) / 0.3)' }}>
            <div className="container">
                <h2 className="section-title">{t.title.split(' ')[0]} <span className="gradient-text">{t.title.split(' ').slice(1).join(' ')}</span></h2>

                <div className="experience-timeline">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="experience-card glass"
                        >
                            <div className="exp-icon">
                                {exp.type === 'work' ? <Briefcase size={20} /> : <GraduationCap size={20} />}
                            </div>
                            <div className="exp-content">
                                <div className="exp-header">
                                    <h3>{exp.title}</h3>
                                    <span className="exp-date">
                                        <Calendar size={14} style={{ marginRight: '0.4rem' }} />
                                        {exp.period}
                                    </span>
                                </div>
                                <h4 className="exp-company">{exp.company}</h4>
                                <p className="exp-desc">{exp.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
                .experience-timeline {
                    display: flex;
                    flex-direction: column;
                    gap: 2rem;
                    max-width: 800px;
                    margin: 0 auto;
                }
                .experience-card {
                    padding: 2rem;
                    display: flex;
                    gap: 1.5rem;
                    position: relative;
                }
                .experience-card::before {
                    content: '';
                    position: absolute;
                    left: -1rem;
                    top: 2.5rem;
                    width: 2px;
                    height: calc(100% + 1rem);
                    background: linear-gradient(to bottom, hsl(var(--primary)), transparent);
                    display: none;
                }
                .exp-icon {
                    width: 45px;
                    height: 45px;
                    border-radius: 12px;
                    background: hsl(var(--primary) / 0.1);
                    color: hsl(var(--primary));
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                .exp-content { flex: 1; }
                .exp-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 0.5rem;
                }
                .exp-date {
                    display: flex;
                    align-items: center;
                    font-size: 0.85rem;
                    color: hsl(var(--primary));
                    font-weight: 600;
                    padding: 0.3rem 0.8rem;
                    background: hsl(var(--primary) / 0.1);
                    border-radius: 20px;
                }
                .exp-company {
                    color: hsl(var(--muted));
                    font-weight: 500;
                    margin-bottom: 1rem;
                }
                .exp-desc {
                    color: hsl(var(--muted));
                    font-size: 0.95rem;
                    line-height: 1.6;
                }
                @media (max-width: 768px) {
                    .exp-header { flex-direction: column; align-items: flex-start; gap: 0.5rem; }
                    .experience-card { padding: 1.5rem; gap: 1rem; }
                }
            `}</style>
        </section>
    );
};

export default Experience;
