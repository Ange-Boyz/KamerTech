
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/mockData';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id);
  const [activeImg, setActiveImg] = useState(product?.image);

  if (!product) return <div className="pt-32 text-center">Product not found.</div>;

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Gallery */}
          <div className="space-y-6">
            <div className="aspect-square bg-white rounded-3xl overflow-hidden border border-gray-100 flex items-center justify-center p-12">
              <img src={activeImg} alt={product.name} className="w-full h-full object-contain" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.gallery.map((img, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveImg(img)}
                  className={`aspect-square bg-white rounded-2xl overflow-hidden border p-4 transition-all
                    ${activeImg === img ? 'border-orange-500 shadow-lg' : 'border-gray-100 hover:border-gray-300'}
                  `}
                >
                  <img src={img} alt="" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <div className="mb-2">
              <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">{product.category}</span>
            </div>
            <h1 className="text-5xl font-serif font-bold text-gray-900 mb-6">{product.name}</h1>
            <p className="text-3xl font-light text-gray-900 mb-8">${product.price.toLocaleString()}</p>
            
            <p className="text-gray-500 leading-relaxed mb-12 text-lg">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-x-8 gap-y-6 mb-12">
              {Object.entries(product.specs).map(([key, val]) => (
                <div key={key}>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{key}</p>
                  <p className="text-gray-900 font-medium">{val}</p>
                </div>
              ))}
            </div>

            <div className="mt-auto flex space-x-4">
              <button className="flex-1 bg-black text-white h-16 rounded-full font-bold text-sm hover:bg-gray-800 transition-all shadow-xl shadow-black/10">
                Add to Cart
              </button>
              <button className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all">
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
