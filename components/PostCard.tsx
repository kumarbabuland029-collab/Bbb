
import React from 'react';
import { Post } from '../types';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from './icons';

interface PostCardProps {
    post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
    return (
        <article className="bg-white rounded-lg shadow-md overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
            <Link to={`/post/${post.slug}`} className="block">
                <img src={post.imageUrl} alt={post.title} className="w-full h-56 object-cover" />
            </Link>
            <div className="p-6 flex flex-col flex-grow">
                <p className="text-sm font-semibold text-accent uppercase">{post.category.name}</p>
                <h3 className="mt-2 text-2xl font-serif font-bold text-textDark group-hover:text-primary transition-colors">
                    <Link to={`/post/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="mt-3 text-gray-600 flex-grow">{post.excerpt}</p>
                <div className="mt-6 flex items-center justify-between">
                     <div className="flex items-center">
                        <img src={post.author.avatarUrl} alt={post.author.name} className="h-10 w-10 rounded-full object-cover" />
                        <div className="ml-3">
                            <p className="text-sm font-medium text-textDark">{post.author.name}</p>
                            <p className="text-sm text-gray-500">{post.publishedDate}</p>
                        </div>
                    </div>
                    <Link to={`/post/${post.slug}`} className="flex items-center text-primary font-semibold group-hover:text-accent transition-colors">
                        Read More
                        <ArrowRightIcon className="w-4 h-4 ml-1" />
                    </Link>
                </div>
            </div>
        </article>
    );
};
