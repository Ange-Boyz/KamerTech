
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="group h-full flex flex-col">
      <div className="bg-white rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-100 h-full flex flex-col">
        <div className="relative aspect-square overflow-hidden bg-gray-50 flex items-center justify-center p-8 group-hover:bg-white transition-colors duration-500">
          {/* Badge - Optional based on logic, static for now matching style */}
          <div className="absolute top-4 left-4 z-10">
            {product.id === '1' && (
              <span className="bg-black/90 text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full backdrop-blur-sm">
                Best Seller
              </span>
            )}
          </div>

          {/* Brand Logo Placeholder - mimicking the Nike logo in reference */}
          <div className="absolute top-4 right-4 z-10 opacity-30">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z" />
            </svg>
          </div>

          <img
            src={product.image}
            alt={product.name}
            className="w-full h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-110 drop-shadow-xl"
          />

          {/* Pagination dots simulation for visual matching */}
          <div className="absolute bottom-4 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
          </div>
        </div>

        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight">{product.name}</h3>
          <p className="text-sm text-gray-400 mb-4 line-clamp-2">{product.description}</p>

          <div className="mt-auto flex items-center justify-between pt-4">
            <div className="bg-gray-100 rounded-full px-4 py-2">
              <span className="text-sm font-bold text-gray-900">${product.price.toLocaleString()}</span>
            </div>

            <button className="bg-black text-white rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider flex items-center gap-2 group-hover:bg-gray-800 transition-colors">
              View Details
              <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
