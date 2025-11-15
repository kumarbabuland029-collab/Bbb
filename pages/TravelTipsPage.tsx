
import React from 'react';
import { Container } from '../components/Container';
import { MOCK_POSTS, CATEGORIES } from '../constants';
import { Link } from 'react-router-dom';

const TravelTipsPage: React.FC = () => {
    const tipCategories = CATEGORIES.filter(c => c.id !== 'destinations');

    return (
        <Container className="py-12 md:py-16">
            <div className="text-center">
                <h1 className="text-5xl font-serif font-bold">Travel Tips</h1>
                <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">Expert advice for every step of your journey. Travel smarter, safer, and cheaper.</p>
            </div>

            <div className="mt-16 space-y-12">
                {tipCategories.map(category => {
                    const postsInCategory = MOCK_POSTS.filter(p => p.category.id === category.id);
                    if (postsInCategory.length === 0) return null;

                    return (
                        <section key={category.id}>
                            <h2 className="text-3xl font-serif font-bold border-b-2 border-primary pb-2">{category.name}</h2>
                            <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                                {postsInCategory.map(post => (
                                    <article key={post.id} className="bg-white rounded-lg shadow-sm overflow-hidden group">
                                        <Link to={`/post/${post.slug}`}>
                                            <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
                                        </Link>
                                        <div className="p-6">
                                            <h3 className="text-xl font-bold font-serif text-textDark group-hover:text-primary transition-colors">
                                                <Link to={`/post/${post.slug}`}>{post.title}</Link>
                                            </h3>
                                            <p className="mt-2 text-gray-600 text-sm">{post.excerpt}</p>
                                            <Link to={`/post/${post.slug}`} className="mt-4 inline-block text-primary font-semibold hover:text-accent">Read Tip &rarr;</Link>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </section>
                    );
                })}
            </div>
        </Container>
    );
};

export default TravelTipsPage;
