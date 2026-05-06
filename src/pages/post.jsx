import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import styles from './Post.module.css';

// Safe HTML renderer for post content
function renderHTMLContent(html) {
    return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function Post() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [allPosts, setAllPosts] = useState([]);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    useEffect(() => {
        async function loadPost() {
            try {
                // Fetch all posts to find prev/next
                const allData = await api.getPosts();
                const transformed = api.transformPosts(allData);
                setAllPosts(transformed);

                // Find current post
                const current = transformed.find(p => p.slug === slug);
                if (!current) throw new Error('Post not found');
                
                setPost(current);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        loadPost();
    }, [slug]);

    if (loading) {
        return <main className={styles.main}><p className={styles.loading}>Loading...</p></main>;
    }

    if (error || !post) {
        return (
            <div className={styles.notFound}>
                <h1>Post not found</h1>
                <Link to="/">← Back home</Link>
            </div>
        );
    }

    // Find prev/next posts
    const postIndex = allPosts.findIndex(p => p.slug === slug);
    const prev = allPosts[postIndex - 1];
    const next = allPosts[postIndex + 1];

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
                        {post.author && <><span className={styles.sep}>·</span><span>By {post.author}</span></>}
                    </div>
                </div>
            </div>

            {/* Article body */}
            <article className={styles.article}>
                <p className={styles.lead}>{post.excerpt}</p>
                <div className={styles.divider} />
                <div className={styles.content}>
                    {renderHTMLContent(post.content)}
                </div>
                
                {/* Optional: Render gallery if exists */}
                {post.gallery?.length > 0 && (
                    <div className={styles.gallery}>
                        {post.gallery.map((img, i) => (
                            <img key={i} src={img} alt={`${post.title} gallery ${i + 1}`} />
                        ))}
                    </div>
                )}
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