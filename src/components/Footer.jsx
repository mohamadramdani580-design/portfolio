import React from 'react';

const Footer = () => {
    return (
        <footer style={{ padding: '4rem 2rem', borderTop: '1px solid var(--glass-border)', textAlign: 'center' }}>
            <div className="container">
                <p className="text-muted" style={{ fontSize: '0.9rem' }}>
                    &copy; {new Date().getFullYear()} Mohammed Ramdani. Tous droits réservés.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
