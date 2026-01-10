
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const location = useLocation();
  const { cartCount } = useCart();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="text-2xl font-serif font-bold tracking-tight hover:opacity-80 transition-opacity">
          Kamer
        </Link>

        <div className="hidden md:flex space-x-12 text-sm font-medium tracking-wide text-gray-500">
          <Link
            to="/"
            className={`hover:text-secondary transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full ${isActive('/') ? 'text-secondary font-semibold after:w-full' : ''}`}
          >
            Home
          </Link>
          <Link
            to="/shop"
            className={`hover:text-secondary transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full ${isActive('/shop') ? 'text-secondary font-semibold after:w-full' : ''}`}
          >
            Shop
          </Link>
          <Link
            to="/blog"
            className={`hover:text-secondary transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full ${isActive('/blog') ? 'text-secondary font-semibold after:w-full' : ''}`}
          >
            Journal
          </Link>
        </div>

        <div className="flex items-center space-x-8">
          <Link to="/login" className="text-sm font-medium text-gray-500 hover:text-secondary transition-colors">Log in</Link>
          <Link to="/cart" className="relative group p-1">
            <svg className="w-6 h-6 text-secondary transition-transform group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold animate-fade-in">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
