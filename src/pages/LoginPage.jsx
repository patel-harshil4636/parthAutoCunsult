import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useFirebase } from "../context/firebase";
import { Car, Mail, Lock, ArrowRight, Shield,  Sparkles } from "lucide-react";

const LoginPage = () => {
  const firebase = useFirebase();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    if (firebase.isLoggedIn) {
      navigate("/");
    }
  }, [firebase, navigate]);

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await firebase.singinUserWithEmailAndPass(email, password);
    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    try {
      await firebase.signinWithGoogle();
    } catch (error) {
      console.error("Google login error:", error);
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Header/Navigation */}
      <nav className="relative z-10 w-full flex justify-between items-center p-6">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
            <Car className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
            AutoConsult<span className="text-slate-400 font-light">Pro</span>
          </h1>
        </div>
        <div className="hidden md:flex items-center gap-2 text-slate-400 text-sm">
          <Sparkles size={16} className="text-yellow-500" />
          <span>Professional Auto Care Platform</span>
        </div>
      </nav>

      <main className="relative z-10 container mx-auto px-4 py-12 flex items-center justify-center min-h-[calc(100vh-80px)]">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Hero Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Welcome Back to <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                  AutoConsultPro
                </span>
              </h1>
              <p className="text-xl text-slate-400">
                Access your service dashboard, manage appointments, and track your vehicle's repair status.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-xl border border-slate-800">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <Shield className="text-blue-500" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-100">Secure Access</h3>
                  <p className="text-slate-400 mt-1">
                    Your data is encrypted and protected with enterprise-grade security.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-xl border border-slate-800">
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <Car className="text-purple-500" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-100">Manage Your Vehicles</h3>
                  <p className="text-slate-400 mt-1">
                    View service history, upcoming appointments, and receive maintenance alerts.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-sm text-slate-500">
              <p>Not a member yet? 
                <button 
                  onClick={() => navigate("/signup")}
                  className="ml-2 text-blue-400 hover:text-blue-300 transition font-medium"
                >
                  Create an account
                </button>
              </p>
            </div>
          </motion.div>

          {/* Right Column - Login Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl shadow-blue-900/10"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white">Sign In</h2>
              <p className="text-slate-400 mt-2">Enter your credentials to continue</p>
            </div>

            <form onSubmit={handleEmailLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-slate-400 text-sm uppercase tracking-wider font-semibold flex items-center gap-2">
                  <Mail size={14} className="text-blue-500" /> Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john.doe@example.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-4 pl-12 focus:ring-2 focus:ring-blue-500 outline-none transition text-slate-200"
                    required
                  />
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500" size={20} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-slate-400 text-sm uppercase tracking-wider font-semibold flex items-center gap-2">
                  <Lock size={14} className="text-blue-500" /> Password
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-4 pl-12 focus:ring-2 focus:ring-blue-500 outline-none transition text-slate-200"
                    required
                  />
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500" size={20} />
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    className="text-sm text-blue-400 hover:text-blue-300 transition"
                  >
                    Forgot password?
                  </button>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Signing In...
                  </>
                ) : (
                  <>
                    Sign In <ArrowRight size={20} />
                  </>
                )}
              </motion.button>
            </form>

            <div className="my-8 flex items-center">
              <div className="flex-grow border-t border-slate-800"></div>
              <span className="mx-4 text-slate-500 text-sm font-medium">OR CONTINUE WITH</span>
              <div className="flex-grow border-t border-slate-800"></div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleGoogleLogin}
              disabled={googleLoading}
              className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium py-4 rounded-xl border border-slate-700 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {googleLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Connecting...
                </>
              ) : (
                <>
                  {/* <Google size={20} className="text-red-500" /> */}
                  Sign in with Google
                </>
              )}
            </motion.button>

            <div className="mt-8 pt-6 border-t border-slate-800">
              <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
                <Shield size={14} className="text-green-500" />
                <span>Your login is secured with end-to-end encryption</span>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-12 text-center text-sm text-slate-500 pb-6">
        <p>© 2024 AutoConsultPro. All rights reserved.</p>
        <div className="flex justify-center gap-6 mt-2">
          <button className="hover:text-slate-300 transition">Terms of Service</button>
          <button className="hover:text-slate-300 transition">Privacy Policy</button>
          <button className="hover:text-slate-300 transition">Contact Support</button>
        </div>
      </footer>
    </div>
  );
};

export default LoginPage;