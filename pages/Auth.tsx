
import React, { useState } from 'react';

const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 bg-gray-50/50">
      <div className="max-w-5xl w-full mx-6 bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-100">
        
        {/* Left Form (Visual matching Reference Image 5) */}
        <div className="flex-1 p-12 lg:p-20">
          <div className="mb-12">
             <div className="flex items-center space-x-2 mb-8">
                <div className="w-8 h-8 bg-orange-600 rounded-lg"></div>
                <span className="text-xl font-serif font-bold">Lume.store</span>
             </div>
             <h2 className="text-4xl font-serif font-bold mb-2">{isLogin ? 'Login' : 'Join Lume'}</h2>
             <p className="text-gray-400 text-sm">Experience the future of hardware, built for you.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <button className="w-full h-14 border border-gray-200 rounded-2xl flex items-center justify-center space-x-3 hover:bg-gray-50 transition-all text-sm font-medium text-gray-700">
               <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-5 h-5" alt="Google" />
               <span>Sign in with Google</span>
            </button>

            <div className="flex items-center space-x-4">
              <div className="flex-1 h-px bg-gray-100"></div>
              <span className="text-gray-300 text-[10px] uppercase font-bold">or</span>
              <div className="flex-1 h-px bg-gray-100"></div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">Email</label>
              <input type="email" placeholder="kamil@lume.store" className="w-full h-14 bg-gray-50 rounded-2xl px-6 outline-none border border-transparent focus:border-orange-500/30 transition-all" />
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">Password</label>
              <input type="password" placeholder="••••••••" className="w-full h-14 bg-gray-50 rounded-2xl px-6 outline-none border border-transparent focus:border-orange-500/30 transition-all" />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500" />
                <span className="text-xs text-gray-500 group-hover:text-gray-700">Remember me</span>
              </label>
              <button className="text-xs font-bold text-orange-600 hover:underline">Forgot password?</button>
            </div>

            <button className="w-full h-16 bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-full font-bold shadow-lg shadow-orange-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
              {isLogin ? 'Login' : 'Create Account'}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500">
            {isLogin ? "Don't have an account?" : "Already a member?"}{' '}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="font-bold text-orange-600 hover:underline"
            >
              {isLogin ? 'Sign up' : 'Login'}
            </button>
          </p>
        </div>

        {/* Right Visual (Visual matching Reference Image 5) */}
        <div className="flex-1 bg-black p-12 lg:p-20 relative overflow-hidden hidden md:flex items-center justify-center">
          <div className="absolute inset-0 z-0">
             <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-orange-900/30 to-black"></div>
             <div className="absolute bottom-[-20%] left-[-20%] w-[80%] h-[80%] bg-orange-600/10 blur-[100px] rounded-full"></div>
          </div>
          <div className="relative z-10 text-center">
            <h3 className="text-white text-3xl font-serif font-bold mb-6">Spend Smarter.<br/>Build Faster.</h3>
            <img 
              src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=600&auto=format&fit=crop" 
              className="w-full rounded-2xl shadow-2xl rotate-[-5deg]" 
              alt="Device" 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
