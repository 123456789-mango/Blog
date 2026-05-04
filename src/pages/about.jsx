import styles from './About.module.css';

export default function About() {
    return (
        <main className={styles.main}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.eyebrow}>◆ About</span>
                    <h1 className={styles.title}>The Margin</h1>
                </div>

                <div className={styles.body}>
                    <div className={styles.portrait}>
                        <img
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80"
                            alt="Author"
                        />
                    </div>
                    <div className={styles.text}>
                        <p>
                            This is a blog about the things I find worth thinking carefully about:
                            how we spend our time, what we read, how we write, and what gets lost
                            when we move too fast.
                        </p>
                        <p>
                            I write essays — long-form pieces that try to work through a single idea
                            without rushing it. Not tutorials, not listicles, not hot takes. Essays
                            in the old sense: attempts.
                        </p>
                        <p>
                            The name comes from the physical margins of books, where readers have
                            always left their best thinking. That's the spirit here — notes in the
                            margins of a life lived with some attention.
                        </p>

                        <div className={styles.divider} />

                        <h2 className={styles.subheading}>What I believe</h2>
                        <ul className={styles.beliefs}>
                            <li>Slow thinking produces better ideas than fast thinking.</li>
                            <li>Reading books is one of the best things a person can do.</li>
                            <li>Boredom is not a problem to be solved.</li>
                            <li>Most things worth doing cannot be optimized.</li>
                            <li>A journal is more useful than a productivity system.</li>
                        </ul>

                        <div className={styles.divider} />

                        <p className={styles.closing}>
                            New essays appear irregularly — when I have something worth saying,
                            not on a schedule. Pace over cadence.
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}