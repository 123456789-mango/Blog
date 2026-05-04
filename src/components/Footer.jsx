import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <div className={styles.top}>
                    <div className={styles.brand}>
                        <span className={styles.logoMark}>◆</span>
                        <span className={styles.logoText}>The Margin</span>
                        <p className={styles.tagline}>
                            Essays on slow living, reading, and the examined life.
                        </p>
                    </div>
                    <nav className={styles.nav}>
                        <Link to="/">Home</Link>
                        <Link to="/about">About</Link>
                    </nav>
                </div>
                <div className={styles.bottom}>
                    <span>© {new Date().getFullYear()} The Margin</span>
                    <span className={styles.built}>Built with React + Vite</span>
                </div>
            </div>
        </footer>
    );
}