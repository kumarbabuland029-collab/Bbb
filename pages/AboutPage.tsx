
import React from 'react';
import { Container } from '../components/Container';
import { AUTHOR_JANE } from '../constants';

const AboutPage: React.FC = () => {
    return (
        <div className="bg-white">
            <Container className="py-16 md:py-24">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center">
                        <img src={AUTHOR_JANE.avatarUrl.replace('100/100', '200/200')} alt={AUTHOR_JANE.name} className="w-48 h-48 rounded-full mx-auto object-cover shadow-2xl" />
                        <h1 className="mt-8 text-5xl font-serif font-bold">Hi, I'm {AUTHOR_JANE.name}</h1>
                        <p className="mt-4 text-2xl text-primary">The traveler behind B-Travel</p>
                    </div>

                    <div className="mt-16 text-lg text-gray-700 space-y-6 prose prose-lg max-w-none">
                        <p>Welcome to B-Travel! My name is Jane, and I'm a twenty-something with an insatiable case of wanderlust. What started as a solo backpacking trip through Southeast Asia has blossomed into a lifelong passion for exploring new cultures, tasting exotic foods, and connecting with people from all walks of life.</p>
                        
                        <p>I created this blog as a space to share my adventures, both the beautiful and the chaotic. Here, you'll find more than just pretty pictures; you'll get honest stories, practical advice, and hopefully, a spark of inspiration to book your own trip.</p>

                        <figure className="!my-12">
                            <img src="https://picsum.photos/id/1011/1000/600" alt="Author traveling" className="rounded-xl shadow-lg"/>
                            <figcaption className="text-center text-sm text-gray-500 mt-2">Somewhere beautiful in the world!</figcaption>
                        </figure>

                        <h2 className="!text-3xl !font-serif !font-bold">Our Mission & Vision</h2>
                        <p>The mission of B-Travel is simple: to inspire and empower you to travel more thoughtfully. I believe travel is a powerful tool for personal growth and understanding. It pushes us out of our comfort zones and broadens our perspectives.</p>
                        <p>My vision is to build a community of curious and respectful travelers who are eager to experience the world authentically. Whether you're a seasoned globetrotter or planning your very first trip, I hope you find something here that resonates with you.</p>

                        <p>Thank you for being here. Let's explore together!</p>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default AboutPage;
