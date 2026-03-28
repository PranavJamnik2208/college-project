import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaEnvelope, FaLock, FaTimes, FaWallet } from "react-icons/fa";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    if (e) e.preventDefault();

    try {
      setError("");
      setLoading(true);
      const user = await login(email, password);

      if (user.role === 'admin') {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error("Login failed", err);
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full flex flex-col relative overflow-hidden font-sans">
      {/* Modern Gradient Background with Professional Colors */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900 z-0"></div>

      {/* Animated Gradient Overlay */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-[-50%] right-[-10%] w-[600px] h-[600px] bg-primary-500/30 rounded-full mix-blend-multiply filter blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-[-50%] left-[-10%] w-[600px] h-[600px] bg-accent-500/20 rounded-full mix-blend-multiply filter blur-[100px] animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-[50%] right-[20%] w-[400px] h-[400px] bg-secondary-500/20 rounded-full mix-blend-multiply filter blur-[80px] animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Project Name Logo - Professional Style */}
      <div className="absolute top-8 left-10 z-20 flex items-center gap-3">
        <div className="bg-gradient-primary p-3 rounded-lg shadow-2xl">
          <FaWallet className="text-white text-2xl" />
        </div>
        <span className="text-white text-2xl font-black tracking-tight drop-shadow-lg">EXPENSE NOTEBOOK</span>
      </div>

      {/* Login Card Container */}
      <div className="flex-1 flex items-center justify-center relative z-10 p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-[480px] bg-white/8 backdrop-blur-2xl border border-white/20 rounded-2xl p-12 shadow-2xl relative overflow-hidden"
        >
          {/* Gradient Border Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-accent-500/10 rounded-2xl pointer-events-none"></div>

          {/* Close Icon */}
          <button className="absolute top-6 right-6 text-white/70 hover:text-white hover:scale-110 transition-all z-10">
            <FaTimes className="text-xl" />
          </button>

          <div className="relative z-5">
            <h1 className="text-4xl font-bold text-white text-center mb-2">Welcome Back</h1>
            <p className="text-center text-white/70 mb-10 text-sm">Sign in to your account to continue</p>

            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mb-6 p-4 bg-danger-500/20 border border-danger-500/50 text-danger-200 text-sm rounded-lg text-center backdrop-blur-md"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div className="relative group">
                <label className="text-white/80 text-sm font-medium mb-2 block">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full bg-white/5 border border-white/20 py-3 pl-4 pr-12 text-white placeholder-white/50 outline-none focus:border-primary-400 focus:bg-white/10 transition-all rounded-lg text-sm"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <FaEnvelope className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 group-focus-within:text-primary-400 transition-colors" />
                </div>
              </div>

              {/* Password Field */}
              <div className="relative group">
                <label className="text-white/80 text-sm font-medium mb-2 block">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/20 py-3 pl-4 pr-12 text-white placeholder-white/50 outline-none focus:border-primary-400 focus:bg-white/10 transition-all rounded-lg text-sm"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <FaLock className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 group-focus-within:text-primary-400 transition-colors" />
                </div>
              </div>

              {/* Options */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer select-none text-white/70 hover:text-white transition-colors">
                  <input type="checkbox" className="w-4 h-4 rounded border-primary-400 accent-primary-500 cursor-pointer" />
                  <span>Remember me</span>
                </label>
                <button type="button" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
                  Forgot Password?
                </button>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-primary text-white font-bold py-3 rounded-lg hover:shadow-xl hover:shadow-primary-500/50 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-lg mt-8"
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>

              {/* Divider */}
              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/20"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-gradient-to-br from-primary-900 via-primary-800 to-secondary-900 text-white/60">or</span>
                </div>
              </div>

              {/* Register Link */}
              <div className="text-center text-white/80 text-sm">
                Don't have an account?
                <Link to="/signup" className="ml-1 text-primary-400 font-bold hover:text-primary-300 transition-colors">
                  Create one
                </Link>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
