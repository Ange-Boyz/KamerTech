
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="text-2xl font-serif font-bold tracking-tight">Kamer</Link>

        <div className="hidden md:flex space-x-10 text-sm font-large text-gray-600">
          <Link to="/" className={`hover:text-black transition-colors ${isActive('/') ? 'text-black font-semibold' : ''}`}>Home</Link>
          <Link to="/shop" className={`hover:text-black transition-colors ${isActive('/shop') ? 'text-black font-semibold' : ''}`}>Shop</Link>
          <Link to="/blog" className={`hover:text-black transition-colors ${isActive('/blog') ? 'text-black font-semibold' : ''}`}>Blog</Link>
        </div>

        <div className="flex items-center space-x-6">
          <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-black">Log in</Link>
          <Link to="/cart" className="relative group p-2">
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">0</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
