import { useState } from 'react';
import { Link } from 'react-router-dom';
import BlogCard from '../components/BlogCard';
import { categories, posts } from '../data/posts';
import styles from './Home.module.css';

export default function Home() {
    const [activeCategory, setActiveCategory] = useState('All');

    const featured = posts.find(p => p.featured);
    const filtered = posts
        .filter(p => !p.featured)
        .filter(p => activeCategory === 'All' || p.category === activeCategory);

    return (
        <main className={styles.main}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.heroInner}>
                    <p className={styles.heroEyebrow}>
                        <span className={styles.dot}>◆</span> A personal blog
                    </p>
                    <h1 className={styles.heroTitle}>
                        The Margin
                    </h1>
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