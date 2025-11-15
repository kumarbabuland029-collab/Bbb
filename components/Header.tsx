
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { Container } from './Container';
import { GlobeAltIcon, MenuIcon, XIcon, SearchIcon } from './icons';


export const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
            <Container>
                <div className="flex items-center justify-between h-20">
                    <a href="#/" className="flex items-center space-x-2 text-2xl font-serif font-bold text-primary">
                        <GlobeAltIcon className="h-8 w-8" />
                        <span>B-Travel</span>
                    </a>

                    <nav className="hidden md:flex items-center space-x-8">
                        {NAV_LINKS.map(link => (
                            <NavLink
                                key={link.name}
                                to={link.href.substring(1)}
                                className={({ isActive }) =>
                                    `text-lg font-medium transition-colors hover:text-primary ${isActive ? 'text-primary' : 'text-textDark'}`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </nav>
                    
                    <div className="hidden md:flex items-center space-x-4">
                         <div className="relative">
                            <input
                                type="search"
                                placeholder="Search..."
                                className="pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-primary/50 w-48 transition-all"
                            />
                            <SearchIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        </div>
                    </div>

                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-textDark">
                            {isOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden pb-4">
                        <nav className="flex flex-col space-y-4">
                            {NAV_LINKS.map(link => (
                                <NavLink
                                    key={link.name}
                                    to={link.href.substring(1)}
                                    onClick={() => setIsOpen(false)}
                                    className={({ isActive }) =>
                                        `text-lg font-medium text-center py-2 rounded-md transition-colors hover:bg-primary/10 ${isActive ? 'text-primary' : 'text-textDark'}`
                                    }
                                >
                                    {link.name}
                                </NavLink>
                            ))}
                        </nav>
                         <div className="relative mt-4">
                            <input
                                type="search"
                                placeholder="Search..."
                                className="pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-primary/50 w-full transition-all"
                            />
                            <SearchIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        </div>
                    </div>
                )}
            </Container>
        </header>
    );
};
