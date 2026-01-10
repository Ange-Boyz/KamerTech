
import React, { useState } from 'react';
import { products } from '../data/mockData';
import ProductCard from '../components/ProductCard';

const ProductListing: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Business', 'Creative', 'Gaming', 'Ultraportable'];

  const filteredProducts = filter === 'All' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h1 className="text-5xl font-serif font-bold mb-8">The Collection</h1>
          
          <div className="flex flex-wrap gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase transition-all
                  ${filter === cat 
                    ? 'bg-black text-white shadow-lg' 
                    : 'bg-white text-gray-500 border border-gray-100 hover:bg-gray-50'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-24 text-center">
            <p className="text-gray-400">No models found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductListing;
