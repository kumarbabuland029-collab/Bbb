
import React from 'react';
import { Container } from './Container';
import { GlobeAltIcon, InstagramIcon, PinterestIcon, FacebookIcon } from './icons';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-textDark text-white mt-16">
            <Container className="py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="space-y-4">
                        <a href="#/" className="flex items-center space-x-2 text-2xl font-serif font-bold text-white">
                            <GlobeAltIcon className="h-8 w-8" />
                            <span>B-Travel</span>
                        </a>
                        <p className="text-gray-300">Your adventure awaits. Discover the world with us.</p>
                        <div className="flex space-x-4 pt-2">
                           <a href="#" className="text-gray-300 hover:text-accent transition-colors"><InstagramIcon className="w-6 h-6" /></a>
                           <a href="#" className="text-gray-300 hover:text-accent transition-colors"><PinterestIcon className="w-6 h-6" /></a>
                           <a href="#" className="text-gray-300 hover:text-accent transition-colors"><FacebookIcon className="w-6 h-6" /></a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-white uppercase tracking-wider">Quick Links</h3>
                        <ul className="mt-4 space-y-2">
                            <li><a href="#/about" className="text-gray-300 hover:text-accent transition-colors">About</a></li>
                            <li><a href="#/contact" className="text-gray-300 hover:text-accent transition-colors">Contact</a></li>
                            <li><a href="#" className="text-gray-300 hover:text-accent transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>

                    <div>
                         <h3 className="text-lg font-semibold text-white uppercase tracking-wider">Newsletter</h3>
                         <p className="mt-4 text-gray-300">Subscribe for the latest travel inspiration and tips.</p>
                         <form className="mt-4 flex">
                            <input type="email" placeholder="Your Email" className="w-full px-4 py-2 text-textDark rounded-l-md focus:outline-none focus:ring-2 focus:ring-accent" />
                            <button type="submit" className="bg-accent text-white px-4 py-2 rounded-r-md hover:bg-opacity-80 transition-colors font-semibold">Subscribe</button>
                         </form>
                    </div>
                </div>

                <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-400">
                    <p>&copy; {new Date().getFullYear()} B-Travel. All Rights Reserved.</p>
                </div>
            </Container>
        </footer>
    );
};
