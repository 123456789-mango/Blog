import { Link } from 'react-router-dom';
import styles from './BlogCard.module.css';

export default function BlogCard({ post, index = 0 }) {
    return (
        <Link
            to={`/post/${post.slug}`}
            className={styles.card}
            style={{ animationDelay: `${index * 0.08}s` }}
        >
            <div className={styles.imageWrap}>
                <img src={post.image} alt={post.title} className={styles.image} loading="lazy" />
                <span className={styles.category}>{post.category}</span>
            </div>
            <div className={styles.body}>
                <div className={styles.meta}>
                    <span className={styles.date}>{post.date}</span>
                    <span className={styles.dot}>·</span>
                    <span className={styles.readTime}>{post.readTime}</span>
                </div>
                <h2 className={styles.title}>{post.title}</h2>
                <p className={styles.excerpt}>{post.excerpt}</p>
                <span className={styles.readMore}>Read essay →</span>
            </div>
        </Link>
    );
}