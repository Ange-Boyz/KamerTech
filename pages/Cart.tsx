
import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/mockData';

const Cart: React.FC = () => {
  // Simulating 1 item for display
  const cartItems = [products[0]];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-serif font-bold mb-12">Your Cart</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-8">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center space-x-6 py-6 border-b border-gray-100">
                <div className="w-40 h-40 bg-gray-50 rounded-2xl overflow-hidden p-6 flex items-center justify-center">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-medium text-gray-900">{item.name}</h3>
                      <p className="text-gray-400 text-sm mt-1">{item.category}</p>
                    </div>
                    <button className="text-gray-300 hover:text-red-500 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="mt-8 flex items-center justify-between">
                    <div className="flex items-center border border-gray-100 rounded-full h-10 px-4 space-x-6">
                      <button className="text-gray-400">-</button>
                      <span className="text-sm font-bold">1</span>
                      <button className="text-gray-400">+</button>
                    </div>
                    <span className="text-xl font-bold">${item.price.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
            <Link to="/shop" className="inline-block mt-8 text-sm font-bold text-gray-500 border-b border-gray-200 pb-1 hover:text-black">Continue Shopping</Link>
          </div>

          <div className="bg-gray-50 rounded-[32px] p-10 h-fit">
            <h3 className="text-2xl font-serif font-bold mb-8">Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span className="text-gray-900">$2,499.00</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Shipping</span>
                <span className="text-gray-900 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Tax</span>
                <span className="text-gray-900">$199.92</span>
              </div>
            </div>
            <div className="h-px bg-gray-200 mb-8"></div>
            <div className="flex justify-between text-xl font-bold mb-10">
              <span>Total</span>
              <span>$2,698.92</span>
            </div>
            <button className="w-full h-16 bg-black text-white rounded-full font-bold text-sm hover:bg-gray-800 transition-all shadow-xl shadow-black/10">
              Checkout Now
            </button>
            <div className="mt-6 flex justify-center space-x-4 opacity-30">
               {/* Mock payment icons */}
               <div className="w-10 h-6 bg-gray-400 rounded"></div>
               <div className="w-10 h-6 bg-gray-400 rounded"></div>
               <div className="w-10 h-6 bg-gray-400 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
