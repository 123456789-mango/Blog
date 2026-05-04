import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { posts } from '../data/posts';
import styles from './Post.module.css';

function renderContent(content) {
    return content.split('\n\n').map((block, i) => {
        if (block.startsWith('## ')) {
            return <h2 key={i} className={styles.heading}>{block.slice(3)}</h2>;
        }
        return <p key={i} className={styles.paragraph}>{block}</p>;
    });
}

export default function Post() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const post = posts.find(p => p.slug === slug);
    const postIndex = posts.findIndex(p => p.slug === slug);
    const prev = posts[postIndex - 1];
    const next = posts[postIndex + 1];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!post) {
        return (
            <div className={styles.notFound}>
                <h1>Post not found</h1>
                <Link to="/">← Back home</Link>
            </div>
        );
    }

    return (
        <main className={styles.main}>
            {/* Back */}
            <div className={styles.backWrap}>
                <button className={styles.back} onClick={() => navigate(-1)}>← Back</button>
            </div>

            {/* Hero image */}
            <div className={styles.cover}>
                <img src={post.image} alt={post.title} />
                <div className={styles.coverOverlay} />
                <div className={styles.coverContent}>
                    <span className={styles.category}>{post.category}</span>
                    <h1 className={styles.title}>{post.title}</h1>
                    <div className={styles.meta}>
                        <span>{post.date}</span>
                        <span className={styles.sep}>·</span>
                        <span>{post.readTime}</span>
                    </div>
                </div>
            </div>

            {/* Article body */}
            <article className={styles.article}>
                <p className={styles.lead}>{post.excerpt}</p>
                <div className={styles.divider} />
                <div className={styles.content}>
                    {renderContent(post.content)}
                </div>
            </article>

            {/* Prev / Next */}
            <nav className={styles.postNav}>
                <div className={styles.navInner}>
                    {prev ? (
                        <Link to={`/post/${prev.slug}`} className={styles.navLink}>
                            <span className={styles.navDir}>← Previous</span>
                            <span className={styles.navTitle}>{prev.title}</span>
                        </Link>
                    ) : <div />}
                    {next ? (
                        <Link to={`/post/${next.slug}`} className={`${styles.navLink} ${styles.navRight}`}>
                            <span className={styles.navDir}>Next →</span>
                            <span className={styles.navTitle}>{next.title}</span>
                        </Link>
                    ) : <div />}
                </div>
            </nav>
        </main>
    );
}