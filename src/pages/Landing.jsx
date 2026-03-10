import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Globe, Zap, Shield, Search } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary/30">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <BarChart3 className="h-5 w-5 text-primary" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            WebRoast
          </span>
        </div>
        <div className="flex gap-4">
          <Link to="/login" className="px-4 py-2 text-sm font-medium hover:text-primary transition-colors">
            Log In
          </Link>
          <Link to="/signup" className="px-4 py-2 text-sm font-medium bg-primary hover:bg-primary/80 transition-colors rounded-full shadow-[0_0_15px_rgba(139,92,246,0.3)]">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-7xl font-extrabold tracking-tight mb-6"
          >
            Roast Your Website <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              Like Never Before
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
          >
            Unleash the power of AI-driven analytics. Get brutal honest feedback, real-time metrics, and SEO insights to crush your competition.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative max-w-2xl mx-auto flex items-center gap-2 p-2 glass rounded-full"
          >
            <div className="flex-1 flex items-center pl-4 gap-2">
              <Search className="w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="https://yourwebsite.com" 
                className="w-full bg-transparent border-none outline-none text-white focus:ring-0 placeholder:text-gray-500"
              />
            </div>
            <Link to="/analysis" className="flex items-center gap-2 bg-gradient-to-r from-primary to-secondary px-6 py-3 rounded-full font-medium hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] transition-all">
              Roast It <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Trusted By Marquee */}
      <section className="py-10 border-y border-white/5 opacity-60">
        <div className="flex overflow-hidden whitespace-nowrap mask-image-gradient">
           <div className="animate-marquee flex gap-16 px-8 items-center text-xl font-bold text-gray-500 uppercase tracking-widest">
             <span>Google</span>
             <span>Microsoft</span>
             <span>Shopify</span>
             <span>Vercel</span>
             <span>Stripe</span>
             <span>Google</span>
             <span>Microsoft</span>
             <span>Shopify</span>
             <span>Vercel</span>
             <span>Stripe</span>
           </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="col-span-1 md:col-span-2 glass rounded-3xl p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 blur-3xl rounded-full" />
            <Globe className="w-10 h-10 text-secondary mb-4" />
            <h3 className="text-2xl font-bold mb-2">Global Audience Heatmap</h3>
            <p className="text-gray-400 max-w-md">Visualize exactly where your traffic is coming from. Our interactive map shows user distribution down to the country level.</p>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="glass rounded-3xl p-8 border-t border-primary/30"
          >
            <Zap className="w-10 h-10 text-primary mb-4" />
            <h3 className="text-2xl font-bold mb-2">Real-time Metrics</h3>
            <p className="text-gray-400">Watch your stats update instantly. Never miss a session spike.</p>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="md:col-span-3 glass rounded-3xl p-10 flex flex-col md:flex-row items-center gap-10"
          >
            <div className="flex-1">
              <Shield className="w-12 h-12 text-emerald-400 mb-6" />
              <h2 className="text-3xl font-bold mb-4">The Ultimate Website Audit</h2>
              <p className="text-gray-400 mb-6 max-w-lg">Our Website Analysis Tool scans your URL, computes a Health Score, and provides a strict checklist of SEO and Performance issues.</p>
            </div>
            <div className="flex-1 w-full bg-[#1A1A24] rounded-xl border border-white/10 p-6 flex items-center justify-center">
               {/* Mock gauge */}
               <div className="relative w-48 h-48 rounded-full border-8 border-gray-800 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-8 border-primary border-t-transparent border-r-transparent transform -rotate-45" />
                  <span className="text-5xl font-bold text-emerald-400">92</span>
               </div>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="border-t border-white/10 py-12 text-center text-gray-500">
        <p>© 2026 WebRoast Analytics. All rights reserved.</p>
      </footer>
    </div>
  );
}
