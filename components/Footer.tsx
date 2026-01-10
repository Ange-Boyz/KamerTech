
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="bg-secondary text-white py-24 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="text-3xl font-serif font-bold tracking-tight text-white hover:text-primary transition-colors">Kamer</Link>
                        <p className="mt-6 text-gray-400 text-sm leading-relaxed max-w-xs">
                            The standard in premium computational hardware. Crafted for those who build the future.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-8 text-gray-500">Explore</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link to="/shop" className="hover:text-white transition-colors">All Models</Link></li>
                            <li><Link to="/shop" className="hover:text-white transition-colors">Zenith Series</Link></li>
                            <li><Link to="/shop" className="hover:text-white transition-colors">AirLight</Link></li>
                            <li><Link to="/shop" className="hover:text-white transition-colors">Accessories</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-8 text-gray-500">Company</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link to="/blog" className="hover:text-white transition-colors">Journal</Link></li>
                            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link to="/impact" className="hover:text-white transition-colors">Impact</Link></li>
                            <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-8 text-gray-500">Newsletter</h4>
                        <p className="text-sm text-gray-400 mb-6">Get early access to drops.</p>
                        <div className="relative group">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="w-full h-12 bg-white/5 rounded-full px-6 outline-none border border-white/10 focus:border-primary/50 transition-all text-sm text-white placeholder:text-gray-600 focus:bg-white/10"
                            />
                            <button className="absolute right-2 top-2 bottom-2 bg-primary text-white px-6 rounded-full text-xs font-bold tracking-wide hover:bg-orange-600 transition-colors shadow-lg shadow-orange-900/20">
                                Join
                            </button>
                        </div>
                    </div>
                </div>
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">
                    <p>© 2024 KamerTech Inc. All rights reserved.</p>
                    <div className="flex space-x-8 mt-6 md:mt-0">
                        <button className="hover:text-white transition-colors">Terms</button>
                        <button className="hover:text-white transition-colors">Privacy</button>
                        <button className="hover:text-white transition-colors">Cookie Policy</button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
