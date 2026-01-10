
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/mockData';
import { useCart } from '../context/CartContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id);
  const [activeImg, setActiveImg] = useState(product?.image);
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  // Update active image when product loads (or id changes)
  React.useEffect(() => {
    setActiveImg(product?.image);
  }, [product]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    }
  };

  if (!product) return <div className="pt-32 text-center text-gray-500">Product not found.</div>;

  return (
    <div className="pt-32 pb-24 min-h-screen bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <Link to="/shop" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-secondary transition-colors group">
            <svg className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            Back to Shop
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Gallery */}
          <div className="space-y-6">
            <div className="aspect-square bg-white rounded-3xl overflow-hidden border border-gray-100 flex items-center justify-center p-12 relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-gray-50 to-transparent opacity-50" />
              <img
                src={activeImg}
                alt={product.name}
                className="w-full h-full object-contain relative z-10 transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(img)}
                  className={`aspect-square bg-white rounded-2xl overflow-hidden border p-4 transition-all duration-300
                    ${activeImg === img ? 'border-primary ring-2 ring-primary/20 scale-95' : 'border-gray-100 hover:border-gray-300'}
                  `}
                >
                  <img src={img} alt="" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <div className="mb-4">
              <span className="text-xs font-bold text-primary uppercase tracking-[0.2em]">{product.category}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-secondary mb-6 leading-tight">{product.name}</h1>
            <p className="text-3xl font-light text-secondary mb-8">${product.price.toLocaleString()}</p>

            <p className="text-gray-500 leading-relaxed mb-12 text-lg font-light">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-x-12 gap-y-8 mb-12 bg-white/50 p-8 rounded-2xl border border-white/60">
              {Object.entries(product.specs).map(([key, val]) => (
                <div key={key}>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">{key}</p>
                  <p className="text-secondary font-semibold text-sm">{val}</p>
                </div>
              ))}
            </div>

            <div className="mt-auto flex space-x-4">
              <button
                onClick={handleAddToCart}
                className={`flex-1 h-16 rounded-full font-bold text-sm uppercase tracking-widest transition-all shadow-xl
                  ${isAdded
                    ? 'bg-green-600 text-white shadow-green-900/20'
                    : 'bg-secondary text-white hover:bg-black hover:scale-[1.02] shadow-black/20'
                  }
                `}
              >
                {isAdded ? 'Added to Cart' : 'Add to Cart'}
              </button>
              <button className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center hover:bg-white hover:shadow-lg transition-all text-gray-400 hover:text-primary">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
