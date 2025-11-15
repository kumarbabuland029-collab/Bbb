
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_POSTS } from '../constants';
import { Container } from '../components/Container';
import { ArrowLeftIcon, ShareIcon, InstagramIcon, PinterestIcon, FacebookIcon } from '../components/icons';

const BlogPostPage: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const post = MOCK_POSTS.find(p => p.slug === slug);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!post) {
        return (
            <Container className="py-24 text-center">
                <h1 className="text-4xl font-bold">Post not found</h1>
                <Link to="/" className="mt-4 inline-block text-primary hover:underline">Go back to Home</Link>
            </Container>
        );
    }
    
    // A simple mock markdown to HTML renderer
    const renderMarkdown = (markdown: string) => {
        const html = markdown
            .replace(/^## (.*$)/gim, '<h2 class="text-3xl font-serif font-bold mt-8 mb-4">$1</h2>')
            .replace(/^### (.*$)/gim, '<h3 class="text-2xl font-serif font-bold mt-6 mb-3">$1</h3>')
            .replace(/\*\s(.*)/gim, '<li class="ml-6 mb-2 list-disc">$1</li>')
            .replace(/!\[(.*?)\]\((.*?)\)/gim, '<img src="$2" alt="$1" class="my-6 rounded-lg shadow-md" />')
            .replace(/\n/g, '<br />');

        return { __html: html };
    };

    return (
        <div>
            <div className="relative h-[50vh]">
                <img src={post.imageUrl} alt={post.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50"></div>
                <Container className="relative h-full flex flex-col justify-end pb-12">
                     <p className="text-lg font-semibold text-accent uppercase">{post.category.name}</p>
                     <h1 className="mt-2 text-4xl md:text-6xl font-serif font-bold text-white max-w-4xl">{post.title}</h1>
                     <div className="mt-6 flex items-center text-white">
                        <img src={post.author.avatarUrl} alt={post.author.name} className="h-12 w-12 rounded-full object-cover border-2 border-white" />
                        <div className="ml-4">
                            <p className="font-semibold">{post.author.name}</p>
                            <p className="text-sm opacity-80">{post.publishedDate}</p>
                        </div>
                    </div>
                </Container>
            </div>

            <Container className="py-16">
                 <div className="max-w-3xl mx-auto">
                     <Link to="/" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline mb-8">
                         <ArrowLeftIcon className="w-4 h-4"/>
                         Back to all posts
                     </Link>

                    <article className="prose prose-lg max-w-none text-gray-800 leading-relaxed space-y-4" dangerouslySetInnerHTML={renderMarkdown(post.content)} />
                    
                    {/* Tags */}
                    <div className="mt-12 flex flex-wrap gap-2">
                        {post.tags.map(tag => (
                            <span key={tag} className="bg-secondary/30 text-secondary-darker font-semibold px-3 py-1 rounded-full text-sm">{tag}</span>
                        ))}
                    </div>
                    
                    <hr className="my-12" />

                    {/* Author Bio */}
                    <div className="bg-white p-8 rounded-lg shadow-sm flex flex-col sm:flex-row items-center gap-6">
                        <img src={post.author.avatarUrl.replace('100/100', '150/150')} alt={post.author.name} className="w-24 h-24 rounded-full object-cover" />
                        <div>
                            <p className="text-sm text-gray-500 uppercase">Written By</p>
                            <h4 className="text-2xl font-bold font-serif">{post.author.name}</h4>
                            <p className="mt-2 text-gray-600">{post.author.bio}</p>
                        </div>
                    </div>
                    
                    {/* Share */}
                    <div className="mt-12 flex flex-col sm:flex-row justify-between items-center bg-gray-50 p-6 rounded-lg">
                        <h4 className="text-lg font-bold flex items-center gap-2 mb-4 sm:mb-0">
                            <ShareIcon className="w-6 h-6" />
                            Share this post
                        </h4>
                        <div className="flex space-x-4">
                           <a href="#" className="text-gray-500 hover:text-accent transition-colors"><FacebookIcon className="w-7 h-7" /></a>
                           <a href="#" className="text-gray-500 hover:text-accent transition-colors"><PinterestIcon className="w-7 h-7" /></a>
                           <a href="#" className="text-gray-500 hover:text-accent transition-colors"><InstagramIcon className="w-7 h-7" /></a>
                        </div>
                    </div>

                    {/* Comments section placeholder */}
                     <div className="mt-16">
                        <h3 className="text-3xl font-serif font-bold">Comments</h3>
                        <div className="mt-6 bg-white p-6 rounded-lg shadow-sm">
                            <p className="text-gray-500">Comments are coming soon!</p>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default BlogPostPage;
