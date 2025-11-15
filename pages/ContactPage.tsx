
import React from 'react';
import { Container } from '../components/Container';
import { MailIcon, InstagramIcon, PinterestIcon, FacebookIcon } from '../components/icons';

const ContactPage: React.FC = () => {
    return (
        <Container className="py-16 md:py-24">
            <div className="max-w-4xl mx-auto text-center">
                 <h1 className="text-5xl font-serif font-bold">Get In Touch</h1>
                 <p className="mt-4 text-xl text-gray-600">Have a question, a collaboration idea, or just want to say hello? I'd love to hear from you!</p>
            </div>
            
            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                <div className="bg-white p-8 rounded-lg shadow-lg">
                    <h2 className="text-3xl font-serif font-bold">Send a Message</h2>
                    <form className="mt-6 space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-textDark">Name</label>
                            <input type="text" id="name" name="name" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary" />
                        </div>
                         <div>
                            <label htmlFor="email" className="block text-sm font-medium text-textDark">Email</label>
                            <input type="email" id="email" name="email" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary" />
                        </div>
                         <div>
                            <label htmlFor="message" className="block text-sm font-medium text-textDark">Message</label>
                            <textarea id="message" name="message" rows={5} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"></textarea>
                        </div>
                        <div>
                            <button type="submit" className="w-full bg-primary text-white font-bold py-3 px-6 rounded-md shadow-lg hover:bg-opacity-90 transition-colors">
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
                
                <div className="space-y-8">
                    <div className="flex items-start space-x-4">
                        <MailIcon className="w-8 h-8 text-primary mt-1"/>
                        <div>
                            <h3 className="text-xl font-bold">Email</h3>
                            <p className="text-gray-600">For inquiries and collaborations</p>
                            <a href="mailto:hello@b-travel.com" className="text-primary hover:underline">hello@b-travel.com</a>
                        </div>
                    </div>
                    <div className="flex items-start space-x-4">
                        <div className="bg-primary p-2 rounded-full text-white mt-1">
                          <InstagramIcon className="w-4 h-4"/>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold">Social Media</h3>
                            <p className="text-gray-600">Follow along for daily updates and inspiration</p>
                             <div className="flex space-x-4 pt-2">
                               <a href="#" className="text-textDark hover:text-primary transition-colors"><InstagramIcon className="w-6 h-6" /></a>
                               <a href="#" className="text-textDark hover:text-primary transition-colors"><PinterestIcon className="w-6 h-6" /></a>
                               <a href="#" className="text-textDark hover:text-primary transition-colors"><FacebookIcon className="w-6 h-6" /></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Container>
    );
};

export default ContactPage;
