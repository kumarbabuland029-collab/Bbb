
import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/Container';
import { PostCard } from '../components/PostCard';
import { MOCK_POSTS, AUTHOR_JANE } from '../constants';
import { BookOpenIcon, MapIcon, LightBulbIcon } from '../components/icons';

const HomePage: React.FC = () => {
    const featuredPosts = MOCK_POSTS.slice(0, 3);
    const travelTips = MOCK_POSTS.filter(p => p.category.id.includes('tips') || p.category.id.includes('packing')).slice(0, 3);

    return (
        <div className="space-y-16 md:space-y-24">
            {/* Hero Section */}
            <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-white text-center">
                <div className="absolute inset-0 bg-black opacity-40"></div>
                <img src="https://picsum.photos/id/1015/1920/1080" alt="Travel background" className="absolute inset-0 w-full h-full object-cover" />
                <div className="relative z-10 px-4">
                    <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight">B-Travel: Your Adventure Awaits</h1>
                    <p className="mt-4 text-xl md:text-2xl max-w-2xl mx-auto">Exploring the world, one story at a time. Your ultimate guide to authentic travel experiences.</p>
                    <Link to="/destinations" className="mt-8 inline-block bg-accent text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-opacity-90 transform hover:scale-105 transition-all">
                        Explore Destinations
                    </Link>
                </div>
            </section>

            {/* Featured Posts */}
            <section>
                <Container>
                    <h2 className="text-4xl font-serif font-bold text-center">Featured Stories</h2>
                    <p className="text-center mt-2 text-lg text-gray-600">Our latest and greatest adventures</p>
                    <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {featuredPosts.map(post => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </div>
                </Container>
            </section>

             {/* Destination Highlights */}
            <section className="bg-white py-16 md:py-24">
                <Container className="text-center">
                    <h2 className="text-4xl font-serif font-bold">Explore by Region</h2>
                    <p className="mt-2 text-lg text-gray-600">Find your next destination</p>
                    <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {['Europe', 'Asia', 'North America', 'South America', 'Africa', 'Oceania'].map(region => (
                           <Link to="/destinations" key={region} className="group relative rounded-lg overflow-hidden">
                                <img src={`https://picsum.photos/seed/${region}/400/500`} alt={region} className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-300"/>
                                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                                    <h3 className="text-2xl font-bold text-white">{region}</h3>
                                </div>
                            </Link>
                        ))}
                    </div>
                </Container>
            </section>
            
            {/* Travel Tips */}
            <section>
                <Container>
                     <h2 className="text-4xl font-serif font-bold text-center">Practical Travel Tips</h2>
                    <p className="text-center mt-2 text-lg text-gray-600">Travel smarter with our expert advice</p>
                    <div className="mt-12 grid gap-8 md:grid-cols-3">
                        {travelTips.map(tip => (
                            <div key={tip.id} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow">
                                <LightBulbIcon className="w-8 h-8 text-secondary mb-4"/>
                                <h3 className="text-xl font-bold font-serif">{tip.title}</h3>
                                <p className="mt-2 text-gray-600">{tip.excerpt}</p>
                                <Link to={`/post/${tip.slug}`} className="mt-4 inline-block text-primary font-semibold hover:text-accent">Read Tip &rarr;</Link>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
            
            {/* About Me Preview */}
            <section className="bg-secondary/20 py-16 md:py-24">
                <Container>
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="md:w-1/3">
                            <img src={AUTHOR_JANE.avatarUrl.replace('100/100', '400/400')} alt={AUTHOR_JANE.name} className="rounded-full w-64 h-64 mx-auto object-cover shadow-xl"/>
                        </div>
                        <div className="md:w-2/3 text-center md:text-left">
                            <h2 className="text-4xl font-serif font-bold">About The Author</h2>
                            <p className="mt-4 text-lg text-gray-700">{AUTHOR_JANE.bio}</p>
                            <Link to="/about" className="mt-6 inline-block bg-primary text-white font-bold px-6 py-3 rounded-full shadow-lg hover:bg-opacity-90 transform hover:scale-105 transition-all">
                                Learn More
                            </Link>
                        </div>
                    </div>
                </Container>
            </section>

             {/* Instagram Feed */}
            <section>
                <Container className="text-center">
                    <h2 className="text-4xl font-serif font-bold">Follow on Instagram</h2>
                    <p className="mt-2 text-lg text-gray-600">@BTravelAdventures</p>
                    <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[1,2,3,4].map(i => (
                            <div key={i} className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                                <img src={`https://picsum.photos/id/10${i+40}/500/500`} alt="Instagram post" className="w-full h-full object-cover"/>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Newsletter */}
            <section className="py-16">
                 <Container>
                    <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 text-center max-w-3xl mx-auto">
                        <h2 className="text-4xl font-serif font-bold text-textDark">Join Our Journey</h2>
                        <p className="mt-4 text-lg text-gray-600">Subscribe to our newsletter to receive the latest travel stories, tips, and exclusive offers directly in your inbox.</p>
                        <form className="mt-8 flex flex-col md:flex-row max-w-lg mx-auto">
                           <input type="email" placeholder="Enter your email address" className="w-full px-5 py-3 border border-gray-300 rounded-md md:rounded-r-none focus:outline-none focus:ring-2 focus:ring-primary" />
                           <button type="submit" className="mt-2 md:mt-0 bg-accent text-white font-bold px-6 py-3 rounded-md md:rounded-l-none hover:bg-opacity-90 transition-colors w-full md:w-auto">Subscribe</button>
                        </form>
                    </div>
                </Container>
            </section>

        </div>
    );
};

export default HomePage;
