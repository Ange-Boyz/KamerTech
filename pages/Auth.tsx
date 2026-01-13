import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:8000/api/auth";

const Auth: React.FC = () => {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔐 LOGIN
  const handleLogin = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // 🚀 REDIRECT TO LANDING PAGE
      navigate("/");

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 📝 REGISTER
  const handleRegister = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // 🚀 REDIRECT TO LANDING PAGE
      navigate("/");

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 📨 SUBMIT
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    isLogin ? handleLogin() : handleRegister();
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 bg-gray-50/50">
      <div className="max-w-5xl w-full mx-6 bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-100">

        {/* LEFT */}
        <div className="flex-1 p-12 lg:p-20">
          <div className="mb-12">
            <div className="flex items-center space-x-2 mb-8">
              <div className="w-8 h-8 bg-orange-600 rounded-lg"></div>
              <span className="text-xl font-serif font-bold">Lume.store</span>
            </div>
            <h2 className="text-4xl font-serif font-bold mb-2">
              {isLogin ? "Login" : "Join Lume"}
            </h2>
            <p className="text-gray-400 text-sm">
              Experience the future of hardware, built for you.
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {!isLogin && (
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase block mb-2">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="your name"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full h-14 bg-gray-50 rounded-2xl px-6 outline-none"
                />
              </div>
            )}

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase block mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="kamil@lume.store"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-14 bg-gray-50 rounded-2xl px-6 outline-none"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase block mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-14 bg-gray-50 rounded-2xl px-6 outline-none"
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <button
              disabled={loading}
              className="w-full h-16 bg-gradient-to-r from-orange-600 to-orange-500 text-white rounded-full font-bold shadow-lg hover:scale-[1.02]"
            >
              {loading
                ? "Please wait..."
                : isLogin
                ? "Login"
                : "Create Account"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500">
            {isLogin ? "Don't have an account?" : "Already a member?"}{" "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="font-bold text-orange-600 hover:underline"
            >
              {isLogin ? "Sign up" : "Login"}
            </button>
          </p>
        </div>

        {/* RIGHT */}
        <div className="flex-1 bg-black p-12 lg:p-20 hidden md:flex items-center justify-center">
          <img
            src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=600"
            className="rounded-2xl shadow-2xl"
            alt="Laptop"
          />
        </div>
      </div>
    </div>
  );
};

export default Auth;
