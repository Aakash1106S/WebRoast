import { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { Search, AlertCircle, CheckCircle2, Zap, Layout, FileText, Smartphone } from 'lucide-react';
import { cn } from '../utils/cn';
import AuthContext from '../context/AuthContext';
import axios from 'axios';

export default function WebsiteAnalysis() {
  const { user } = useContext(AuthContext);
  const [url, setUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [score, setScore] = useState(0);
  const [issues, setIssues] = useState([]);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!url || !user) return;
    setIsAnalyzing(true);
    setScore(0);
    setHasAnalyzed(false);

    try {
      const { data } = await axios.post('http://localhost:5000/api/websites/audit', { url });
      
      setIssues(data.issues);
      setHasAnalyzed(true);
      
      // Animate score based on real data
      const targetScore = data.healthScore;
      let current = 0;
      const interval = setInterval(() => {
        current += 1;
        setScore(current);
        if (current >= targetScore) clearInterval(interval);
      }, 20);

    } catch (error) {
      console.error('Audit Error:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    // Initial animation for mockup purposes if needed
  }, []);

  return (
    <div className="space-y-6 flex flex-col mt-4">
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-white mb-2">Website Analysis</h1>
        <p className="text-gray-400">Run a comprehensive audit to find technical SEO and performance issues.</p>
      </div>

      {/* Input Section */}
      <div className="glass rounded-xl p-6 border border-white/10">
        <form onSubmit={handleAnalyze} className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input
              type="url"
              placeholder="https://yourwebsite.com"
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            disabled={isAnalyzing}
            className="flex items-center gap-2 bg-gradient-to-r from-primary to-secondary px-8 py-3 rounded-xl font-medium text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all disabled:opacity-70"
          >
            {isAnalyzing ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing...
              </>
            ) : (
              'Audit Now'
            )}
          </button>
        </form>
      </div>

      {/* Results Section */}
      <div className={cn("grid grid-cols-1 lg:grid-cols-3 gap-6 transition-opacity duration-500", hasAnalyzed ? "opacity-100" : "opacity-0 pointer-events-none hidden")}>
        
        {/* Health Score Gauge */}
        <div className="glass rounded-xl p-8 border border-white/10 flex flex-col items-center justify-center text-center relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] rounded-full" />
           <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/20 blur-[50px] rounded-full" />
           
           <h3 className="text-lg font-semibold text-white mb-8 relative z-10">Overall Health Score</h3>
           
           <div className="relative w-48 h-48 flex items-center justify-center z-10">
              {/* SVG Gauge */}
              <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                <circle
                  cx="96" cy="96" r="88"
                  fill="none"
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="16"
                  strokeDasharray="552.92" // 2 * pi * r
                />
                <motion.circle
                  cx="96" cy="96" r="88"
                  fill="none"
                  stroke="#8B5CF6" // primary
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeDasharray="552.92"
                  initial={{ strokeDashoffset: 552.92 }}
                  animate={{ strokeDashoffset: 552.92 - (552.92 * score) / 100 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </svg>
              <div className="flex flex-col items-center justify-center">
                 <span className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                    {score}
                 </span>
                 <span className="text-sm text-gray-500 mt-1">out of 100</span>
              </div>
           </div>
           
           <p className="mt-8 text-sm text-gray-400 relative z-10">
             Your website is performing well, but there are a few critical issues to address.
           </p>
        </div>

        {/* Checklist */}
        <div className="lg:col-span-2 glass rounded-xl p-6 border border-white/10">
           <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
             <h3 className="text-lg font-semibold text-white">Issue Checklist</h3>
             <div className="flex gap-4 text-sm font-medium">
               <span className="text-rose-400 flex items-center gap-1">
                 <AlertCircle className="w-4 h-4" /> 
                 {issues.filter(i => i.status === 'error').length} Errors
               </span>
               <span className="text-emerald-400 flex items-center gap-1">
                 <CheckCircle2 className="w-4 h-4" /> 
                 {issues.filter(i => i.status === 'success').length} Passed
               </span>
             </div>
           </div>

           <div className="space-y-4">
              {issues.map((issue, idx) => {
                let Icon = Zap;
                if (issue.type === 'accessibility') Icon = Smartphone;
                if (issue.type === 'seo') Icon = FileText;

                return (
                  <IssueItem 
                    key={idx}
                    icon={<Icon className="w-5 h-5" />} 
                    title={issue.title} 
                    status={issue.status} 
                    detail={issue.detail} 
                  />
                );
              })}
              {issues.length === 0 && (
                <div className="text-gray-500 py-4 text-center">Run an audit to see issues here.</div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
}

function IssueItem({ icon, title, status, detail }) {
  return (
    <div className="flex items-start gap-4 p-4 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-colors">
      <div className={cn("p-2 rounded-lg flex-shrink-0", status === 'error' ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400')}>
        {icon}
      </div>
      <div>
        <h4 className="text-white font-medium mb-1">{title}</h4>
        <p className="text-sm text-gray-400">{detail}</p>
      </div>
    </div>
  )
}
