
import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/mockData';

const LandingPage: React.FC = () => {
  // Select featured products
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="bg-surface min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#f8f8f8]">
        <div className="absolute inset-0 z-0">
          {/* Abstract Background Shapes */}
          <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-purple-200/20 rounded-full blur-[150px] animate-pulse"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-orange-100/30 rounded-full blur-[150px]"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center pt-20">
          <span className="inline-block py-1 px-3 rounded-full bg-white/50 backdrop-blur-sm border border-white/60 text-xs font-bold tracking-[0.2em] uppercase text-gray-500 mb-8 shadow-sm animate-fade-in">
            New Arrival
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-secondary mb-8 tracking-tighter leading-none animate-slide-up">
            Kemar <span className="text-gray-300 italic">Zenith</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Engineered for the impossible. Experience the fusion of art and architecture in our most powerful machine yet.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Link to="/shop" className="bg-secondary text-white px-10 py-4 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-black hover:scale-105 transition-all shadow-xl shadow-black/10">
              Shop Collection
            </Link>
            <Link to="/blog" className="bg-white/80 backdrop-blur text-secondary border border-gray-200 px-10 py-4 rounded-full font-bold text-sm tracking-widest uppercase hover:bg-white transition-all">
              Read the Review
            </Link>
          </div>

          <div className="mt-20 md:mt-24 relative max-w-5xl mx-auto animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="relative z-10 transform hover:scale-[1.01] transition-transform duration-700">
              <img
                src="https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=1200&auto=format&fit=crop"
                alt="Hero Laptop"
                className="w-full h-auto drop-shadow-2xl rounded-2xl border border-white/40"
              />

              {/* Floating UI Elements for 'Tech' feel */}
              <div className="absolute -right-8 md:-right-12 top-1/4 glass-card p-5 rounded-2xl hidden md:block animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-orange-500/30">M3</div>
                  <div className="text-left">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Processor</p>
                    <p className="text-sm font-bold text-secondary">Unleashed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-4">Latest Drops</h2>
              <p className="text-gray-500 max-w-md text-lg font-light">Meticulously crafted for the modern professional. Choose your weapon.</p>
            </div>
            <Link to="/shop" className="group text-secondary font-bold border-b-2 border-secondary pb-1 hover:text-primary hover:border-primary transition-all self-start md:self-auto flex items-center gap-2">
              View All Products
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
