import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount } = useCart();

  const isActive = (path: string) => location.pathname === path;

  // 🔐 Récupérer l'utilisateur
  const user = localStorage.getItem("user");
  const currentUser = user ? JSON.parse(user) : null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="text-2xl font-serif font-bold tracking-tight hover:opacity-80 transition-opacity">
          Kamer
        </Link>

        {/* LINKS */}
        <div className="hidden md:flex space-x-12 text-sm font-medium tracking-wide text-gray-500">
          {["/", "/shop", "/blog"].map((path, i) => (
            <Link
              key={path}
              to={path}
              className={`hover:text-secondary transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-primary hover:after:w-full ${
                isActive(path) ? "text-secondary font-semibold after:w-full" : ""
              }`}
            >
              {["Home", "Shop", "Journal"][i]}
            </Link>
          ))}
        </div>

        {/* RIGHT */}
        <div className="flex items-center space-x-8">

          {/* AUTH */}
          {!currentUser ? (
            <Link
              to="/login"
              className="text-sm font-medium text-gray-500 hover:text-secondary transition-colors"
            >
              Log in
            </Link>
          ) : (
            <div className="relative group">
              <span className="text-sm font-semibold text-secondary cursor-pointer">
                Hi, {currentUser.username}
              </span>

              {/* Dropdown */}
              <div className="absolute right-0 mt-3 w-32 bg-white rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-all pointer-events-none group-hover:pointer-events-auto">
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-xl"
                >
                  Logout
                </button>
              </div>
            </div>
          )}

          {/* CART */}
          <Link to="/cart" className="relative group p-1">
            <svg className="w-6 h-6 text-secondary group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>

            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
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
