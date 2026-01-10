
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import ProductListing from './pages/ProductListing';
import ProductDetail from './pages/ProductDetail';
import Auth from './pages/Auth';
import Cart from './pages/Cart';

const Footer: React.FC = () => (
  <footer className="bg-white border-t border-gray-100 py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="text-2xl font-serif font-bold tracking-tight">LUME</Link>
          <p className="mt-6 text-gray-400 text-sm leading-relaxed">
            The standard in premium computational hardware. Crafted for those who build the future.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Explore</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><Link to="/shop" className="hover:text-black">All Models</Link></li>
            <li><Link to="/shop" className="hover:text-black">Zenith Series</Link></li>
            <li><Link to="/shop" className="hover:text-black">AirLight</Link></li>
            <li><Link to="/shop" className="hover:text-black">Accessories</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><button className="hover:text-black">Journal</button></li>
            <li><button className="hover:text-black">About Us</button></li>
            <li><button className="hover:text-black">Impact</button></li>
            <li><button className="hover:text-black">Careers</button></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Newsletter</h4>
          <p className="text-sm text-gray-400 mb-6">Get early access to drops.</p>
          <div className="relative">
            <input 
              type="email" 
              placeholder="Email address" 
              className="w-full h-12 bg-gray-50 rounded-full px-6 outline-none border border-gray-100 focus:border-orange-500/20 transition-all text-sm"
            />
            <button className="absolute right-2 top-2 bottom-2 bg-black text-white px-4 rounded-full text-xs font-bold">Join</button>
          </div>
        </div>
      </div>
      <div className="pt-12 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em]">
        <p>© 2024 Lume Technologies Inc. All rights reserved.</p>
        <div className="flex space-x-8 mt-6 md:mt-0">
          <button>Terms</button>
          <button>Privacy</button>
          <button>Cookie Policy</button>
        </div>
      </div>
    </div>
  </footer>
);

import { Link } from 'react-router-dom';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/shop" element={<ProductListing />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
