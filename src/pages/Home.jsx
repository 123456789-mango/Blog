import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import BlogCard from '../components/BlogCard';
import { api } from '../services/api';
import styles from './Home.module.css';

export default function Home() {
    const [posts, setPosts] = useState([]);
    const [categories, setCategories] = useState(['All']);
    const [activeCategory, setActiveCategory] = useState('All');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadPosts() {
            try {
                const data = await api.getPosts();
                const transformed = api.transformPosts(data);
                setPosts(transformed);

                // Extract unique categories from tags
                const cats = ['All', ...new Set(transformed.map(p => p.category).filter(Boolean))];
                setCategories(cats);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        loadPosts();
    }, []);

    const featured = posts.find(p => p.featured) || posts[0];
    const filtered = posts
        .filter(p => p.id !== featured?.id)
        .filter(p => activeCategory === 'All' || p.category === activeCategory);

    if (loading) {
        return <main className={styles.main}><p className={styles.loading}>Loading essays...</p></main>;
    }

    if (error) {
        return <main className={styles.main}><p className={styles.error}>Error: {error}</p></main>;
    }

    return (
        <main className={styles.main}>
            <button
                className={styles.refreshBtn}
                onClick={() => window.location.reload()}
                disabled={loading}
            >
                {loading ? 'Refreshing...' : '↻ Refresh'}
            </button>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.heroInner}>
                    <p className={styles.heroEyebrow}>
                        <span className={styles.dot}>◆</span> A personal blog
                    </p>
                    <h1 className={styles.heroTitle}>The Margin</h1>
                    <p className={styles.heroSub}>
                        Essays on slow living, reading, and the examined life.
                    </p>
                </div>
                <div className={styles.heroRule} />
            </section>

            {/* Featured Post */}
            {featured && (
                <section className={styles.featured}>
                    <div className={styles.container}>
                        <span className={styles.sectionLabel}>Featured Essay</span>
                        <Link to={`/post/${featured.slug}`} className={styles.featuredCard}>
                            <div className={styles.featuredImage}>
                                <img src={featured.image} alt={featured.title} />
                                <span className={styles.featuredCategory}>{featured.category}</span>
                            </div>
                            <div className={styles.featuredBody}>
                                <div className={styles.featuredMeta}>
                                    <span>{featured.date}</span>
                                    <span>·</span>
                                    <span>{featured.readTime}</span>
                                </div>
                                <h2 className={styles.featuredTitle}>{featured.title}</h2>
                                <p className={styles.featuredExcerpt}>{featured.excerpt}</p>
                                <span className={styles.featuredCta}>Read the essay →</span>
                            </div>
                        </Link>
                    </div>
                </section>
            )}

            {/* Post Grid */}
            <section className={styles.grid}>
                <div className={styles.container}>
                    <div className={styles.gridHeader}>
                        <span className={styles.sectionLabel}>All Essays</span>
                        <div className={styles.filters}>
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    className={`${styles.filter} ${activeCategory === cat ? styles.filterActive : ''}`}
                                    onClick={() => setActiveCategory(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className={styles.cards}>
                        {filtered.map((post, i) => (
                            <BlogCard key={post.id} post={post} index={i} />
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}