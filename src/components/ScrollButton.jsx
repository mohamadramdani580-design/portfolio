import React, { useState, useEffect } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ScrollButton = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggleVisible = () => {
            const scrolled = document.documentElement.scrollTop;
            if (scrolled > 300) {
                setVisible(true);
            } else if (scrolled <= 300) {
                setVisible(false);
            }
        };
        window.addEventListener('scroll', toggleVisible);
        return () => window.removeEventListener('scroll', toggleVisible);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const scrollToBottom = () => {
        window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: 'smooth'
        });
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    style={{
                        position: 'fixed',
                        bottom: '2rem',
                        right: '2rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                        zIndex: 1000
                    }}
                >
                    <button
                        onClick={scrollToTop}
                        className="scroll-btn glass"
                        title="Vers le haut"
                        style={{
                            width: '45px',
                            height: '45px',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'hsl(var(--foreground))',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <ArrowUp size={20} />
                    </button>
                    <button
                        onClick={scrollToBottom}
                        className="scroll-btn glass"
                        title="Vers le bas"
                        style={{
                            width: '45px',
                            height: '45px',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'hsl(var(--foreground))',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <ArrowDown size={20} />
                    </button>

                    <style>{`
                        .scroll-btn:hover {
                            background: hsl(var(--primary) / 0.2) !important;
                            border-color: hsl(var(--primary)) !important;
                            color: hsl(var(--primary)) !important;
                            transform: scale(1.1);
                        }
                    `}</style>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ScrollButton;
