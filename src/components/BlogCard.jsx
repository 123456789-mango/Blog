import { Link } from 'react-router-dom';
import styles from './BlogCard.module.css';

export default function BlogCard({ post, index = 0 }) {
    return (
        <Link to={`/post/${post.slug}`} className={styles.card} style={{ animationDelay: `${index * 0.1}s` }}>
            <div className={styles.cardImage}>
                <img src={post.image} alt={post.title} loading="lazy" />
                <span className={styles.cardCategory}>{post.category}</span>
            </div>
            <div className={styles.cardBody}>
                <div className={styles.cardMeta}>
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                </div>
                <h3 className={styles.cardTitle}>{post.title}</h3>
                <p className={styles.cardExcerpt}>{post.excerpt}</p>
            </div>
        </Link>
    );
}