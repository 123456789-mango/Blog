const API_BASE = 'https://test.saugatmagar.com.np/api';

export const api = {
  // Fetch all posts
  async getPosts() {
    const res = await fetch(`${API_BASE}/posts`);
    if (!res.ok) throw new Error('Failed to fetch posts');
    return res.json();
  },

  // Fetch single post by slug
  async getPostBySlug(slug) {
    const res = await fetch(`${API_BASE}/posts/${slug}`);
    if (!res.ok) throw new Error('Post not found');
    return res.json();
  },

  // Transform API post to app-friendly format
  transformPost(apiPost) {
    // Extract plain text excerpt from HTML content (first ~150 chars)
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = apiPost.content;
    const plainText = tempDiv.textContent || tempDiv.innerText || '';
    const excerpt = plainText.slice(0, 150).trim() + (plainText.length > 150 ? '...' : '');

    // Format date from ISO string
    const date = new Date(apiPost.createdAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // Estimate read time (~200 words/min)
    const wordCount = plainText.split(/\s+/).length;
    const readTime = `${Math.max(1, Math.round(wordCount / 200))} min read`;

    // Use first tag as category, or default
    const category = apiPost.tags?.[0] || 'Uncategorized';

    return {
      id: apiPost._id,
      slug: apiPost.slug,
      title: apiPost.title,
      excerpt,
      content: apiPost.content, // HTML string
      category,
      date,
      readTime,
      image: apiPost.coverImage,
      featured: false, // API doesn't have this; you can add logic to feature latest, etc.
      author: apiPost.author,
      gallery: apiPost.gallery || [],
      videos: apiPost.videos || [],
      createdAt: apiPost.createdAt,
      updatedAt: apiPost.updatedAt,
    };
  },

  // Transform array of posts
  transformPosts(apiPosts) {
    return apiPosts.map(post => api.transformPost(post));
  }
};