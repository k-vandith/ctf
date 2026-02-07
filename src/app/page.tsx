'use client';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { motion } from 'framer-motion';

export default function LandingPage() {
  const { user, loading } = useAuth();

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#1a1f36] selection:bg-google-blue selection:text-white overflow-x-hidden font-sans">
      {/* Abstract Background Decoration */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-5%] left-[-5%] w-[30%] h-[30%] rounded-full bg-google-blue/10 blur-[120px]" />
        <div className="absolute bottom-[5%] right-[-5%] w-[25%] h-[25%] rounded-full bg-google-red/10 blur-[100px]" />
        <div className="absolute top-[40%] right-[10%] w-[15%] h-[15%] rounded-full bg-google-yellow/10 blur-[80px]" />
      </div>

      <main className="relative z-10 container mx-auto px-6 pt-24 pb-32">
        {/* Hero Section */}
        <section className="flex flex-col items-center text-center mb-32 max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm mb-10"
          >
            <span className="flex h-2 w-2 rounded-full bg-google-green animate-pulse" />
            <span className="text-[10px] font-black tracking-widest uppercase text-gray-500">Live for GDG Community 2026</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-9xl font-black tracking-tight mb-8 leading-[0.95] text-gray-900"
          >
            Level up. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-google-blue via-google-red to-google-yellow">
              Hack Together.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-500 max-w-2xl mb-14 font-medium leading-relaxed"
          >
            Explore vulnerabilities, bypass protections, and master the art of cybersecurity in a competitive arena.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-5 w-full"
          >
            {loading ? (
              <div className="h-16 w-48 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-google-blue"></div>
              </div>
            ) : user ? (
              <Link 
                href="/ctf" 
                className="px-12 py-5 bg-google-blue text-white font-black rounded-2xl transition-all hover:bg-blue-700 hover:scale-[1.03] active:scale-[0.97] shadow-2xl shadow-blue-500/30 text-xl flex items-center gap-3"
              >
                Go to Dashboard
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </Link>
            ) : (
              <>
                <Link 
                  href="/auth/register" 
                  className="px-12 py-5 bg-google-blue text-white font-black rounded-2xl transition-all hover:bg-blue-700 hover:scale-[1.03] active:scale-[0.97] shadow-2xl shadow-blue-500/30 text-xl"
                >
                  Start Hacking Now
                </Link>
                <Link 
                  href="/auth/login" 
                  className="px-12 py-5 bg-white text-gray-900 border-2 border-gray-100 font-black rounded-2xl transition-all hover:border-google-blue/30 hover:bg-gray-50 active:scale-[0.97] text-xl"
                >
                  Login
                </Link>
              </>
            )}
          </motion.div>
        </section>

        {/* Improved Features Layout */}
        <section className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1: Interactive Challenges */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all flex flex-col items-start"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-google-blue mb-8">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
              </div>
              <h3 className="text-2xl font-black mb-4 text-gray-900 uppercase tracking-tight">Interactive Challenges</h3>
              <p className="text-gray-500 font-medium leading-relaxed">
                Hand-crafted scenarios inspired by real-world vulnerabilities. 
                Analyze source code, exploit headers, and manipulate cookies.
              </p>
            </motion.div>

            {/* Feature 2: Community Focused */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-green-500/5 transition-all flex flex-col items-start"
            >
              <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center text-google-green mb-8">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              </div>
              <h3 className="text-2xl font-black mb-4 text-gray-900 uppercase tracking-tight">Community Focused</h3>
              <p className="text-gray-500 font-medium leading-relaxed">
                Built by GDG for developers. Share knowledge, compete fairly, 
                and grow your security mindset within a supportive community.
              </p>
            </motion.div>

            {/* Feature 3: Live Scoreboard */}
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-[#1a1f36] p-10 rounded-[2.5rem] text-white shadow-2xl shadow-blue-900/20 transition-all flex flex-col items-start relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-google-red mb-8">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">Live Leaderboard</h3>
                <p className="text-gray-400 font-medium leading-relaxed">
                  Real-time synchronization. Watch the points shift as players 
                  capture flags. No delays, just instant competitive feedback.
                </p>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-google-red/20 blur-3xl rounded-full" />
            </motion.div>
          </div>
        </section>

        {/* Footer Section */}
        <footer className="mt-40 pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <img 
              src="https://gdg-klhb.vercel.app/gdg-logo.png" 
              alt="GDG Logo" 
              className="h-8 w-auto opacity-80 hover:opacity-100 transition-opacity"
            />
            <span className="font-black text-[10px] uppercase tracking-widest text-gray-400 border-l border-gray-200 pl-4">GDG KLH &bull; 2026</span>
          </div>
          
          <div className="flex gap-10">
            <a href="#" className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-google-blue transition-colors">Platform Status</a>
            <a href="#" className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-google-blue transition-colors">Privacy Policy</a>
            <a href="#" className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-google-blue transition-colors">Code of Conduct</a>
          </div>

          <div className="text-[10px] font-bold text-gray-400">
            &copy; 2026 GDG CTF. All rights reserved.
          </div>
        </footer>
      </main>
    </div>
  );
}
