
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const { cart, addToCart, decreaseQuantity, removeFromCart, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="pt-32 pb-24 min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-3xl font-serif font-bold mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/shop" className="bg-black text-white px-8 py-3 rounded-full font-bold text-sm tracking-wide hover:scale-105 transition-transform">
          Start Shopping
        </Link>
      </div>
    );
  }

  const SHIPPING_COST = 0;
  const TAX_RATE = 0.08;
  const taxAmount = cartTotal * TAX_RATE;
  const finalTotal = cartTotal + SHIPPING_COST + taxAmount;

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-serif font-bold mb-12">Your Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-8">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center space-x-6 py-6 border-b border-gray-100 group">
                <div className="w-32 h-32 md:w-40 md:h-40 bg-gray-50 rounded-2xl overflow-hidden p-6 flex items-center justify-center">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-medium text-gray-900">{item.name}</h3>
                      <p className="text-gray-400 text-sm mt-1">{item.category}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-300 hover:text-red-500 transition-colors p-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="mt-8 flex items-center justify-between">
                    <div className="flex items-center border border-gray-100 rounded-full h-10 px-4 space-x-6 bg-white">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="text-gray-400 hover:text-black transition-colors disabled:opacity-30"
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => addToCart(item)}
                        className="text-gray-400 hover:text-black transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-xl font-bold">${(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
            <Link to="/shop" className="inline-block mt-8 text-sm font-bold text-gray-500 border-b border-gray-200 pb-1 hover:text-black">
              &larr; Continue Shopping
            </Link>
          </div>

          <div className="bg-gray-50 rounded-[32px] p-10 h-fit sticky top-32">
            <h3 className="text-2xl font-serif font-bold mb-8">Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span className="text-gray-900 font-medium">${cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Shipping</span>
                <span className="text-gray-900 font-medium">{SHIPPING_COST === 0 ? 'Free' : `$${SHIPPING_COST}`}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Estimated Tax</span>
                <span className="text-gray-900 font-medium">${taxAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
            </div>
            <div className="h-px bg-gray-200 mb-8"></div>
            <div className="flex justify-between text-xl font-bold mb-10">
              <span>Total</span>
              <span>${finalTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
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
