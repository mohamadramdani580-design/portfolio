import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Database, Code, Smartphone, Globe } from 'lucide-react';

const SkillCard = ({ icon: Icon, title, skills, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        className="glass"
        style={{ padding: '2rem', height: '100%' }}
    >
        <div style={{
            width: '3.5rem',
            height: '3.5rem',
            borderRadius: '0.8rem',
            backgroundColor: 'hsl(var(--primary) / 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.5rem',
            color: 'hsl(var(--primary))'
        }}>
            <Icon size={28} />
        </div>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h3>
        <ul style={{ listStyle: 'none', color: 'hsl(var(--muted))' }}>
            {skills.map((skill) => (
                <li key={skill} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'hsl(var(--primary))', marginRight: '0.8rem' }} />
                    {skill}
                </li>
            ))}
        </ul>
    </motion.div>
);

const Skills = () => {
    const categories = [
        {
            title: "Frontend",
            icon: Layout,
            skills: ["HTML5 / CSS3", "JavaScript (ES6+)", "TypeScript", "Angular", "React", "Vue.js"]
        },
        {
            title: "Backend",
            icon: Server,
            skills: ["PHP", "Laravel", "Symfony", "Node.js (Bases)", "API REST"]
        },
        {
            title: "Base de données",
            icon: Database,
            skills: ["MySQL", ]
        },
        {
            title: "Outils & Autres",
            icon: Code,
            skills: ["Git / GitHub", "Docker", "Agile / Scrum", "Trello / Jira"]
        }
    ];

    return (
        <section id="skills">
            <div className="container">
                <h2 className="section-title">Mes <span className="gradient-text">Compétences</span></h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem'
                }}>
                    {categories.map((cat, index) => (
                        <SkillCard key={cat.title} {...cat} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
