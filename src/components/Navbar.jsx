import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
    }, [location]);

    return (
        <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
            <nav className={styles.nav}>
                <Link to="/" className={styles.logo}>
                    <span className={styles.logoMark}>◆</span>
                    <span className={styles.logoText}>The Margin</span>
                </Link>

                <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
                    <li><Link to="/" className={location.pathname === '/' ? styles.active : ''}>Home</Link></li>
                    <li><Link to="/about" className={location.pathname === '/about' ? styles.active : ''}>About</Link></li>
                </ul>

                <button
                    className={styles.burger}
                    onClick={() => setMenuOpen(m => !m)}
                    aria-label="Toggle menu"
                >
                    <span className={menuOpen ? styles.burgerOpen : ''}></span>
                    <span className={menuOpen ? styles.burgerOpen : ''}></span>
                    <span className={menuOpen ? styles.burgerOpen : ''}></span>
                </button>
            </nav>
        </header>
    );
}