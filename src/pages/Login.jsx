import { useState, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { BarChart3, Github, Twitter, Loader2 } from 'lucide-react';
import AuthContext from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const isSignup = location.pathname === '/signup';
  
  const { login, register } = useContext(AuthContext);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isSignup) {
        await register(name, email, password);
      } else {
        await login(email, password);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel (Image/Branding) */}
      <div className="hidden lg:flex w-1/2 bg-[#0B0B0F] border-r border-white/10 relative overflow-hidden items-center justify-center p-12">
        <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full" />
        <div className="absolute bottom-1/4 -right-1/4 w-[400px] h-[400px] bg-secondary/20 blur-[150px] rounded-full" />
        
        <div className="relative z-10 glass p-10 rounded-3xl border border-white/10 max-w-lg">
          <h2 className="text-4xl font-bold text-white mb-6">
            Unlock the Power of <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              AI-Driven Analytics
            </span>
          </h2>
          <ul className="space-y-4 text-gray-300">
            <li className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-primary" />
              Real-time user tracking
            </li>
            <li className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-secondary" />
              Comprehensive SEO auditing
            </li>
            <li className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-emerald-400" />
              Actionable geographic insights
            </li>
          </ul>
        </div>
      </div>

      {/* Right panel (Form) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background relative">
        <div className="w-full max-w-md space-y-8 relative z-10">
          <div className="text-center">
            <Link to="/" className="inline-flex items-center gap-2 mb-6 cursor-pointer">
              <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-primary" />
              </div>
              <span className="text-2xl font-bold text-white">WebRoast</span>
            </Link>
            <h2 className="text-3xl font-bold tracking-tight text-white mb-2">
              {isSignup ? 'Create an account' : 'Welcome back'}
            </h2>
            <p className="text-sm text-gray-400">
              {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
              <Link to={isSignup ? '/login' : '/signup'} className="font-semibold text-primary hover:text-primary/80">
                {isSignup ? 'Log in' : 'Sign up'}
              </Link>
            </p>
          </div>

          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-3 rounded-lg text-sm text-center">
              {error}
            </div>
          )}

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              {isSignup && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    placeholder="Kalvium User"
                  />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Email address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  placeholder="hello@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              {!isSignup && (
                <>
                  <div className="flex items-center">
                    <input
                      id="remember-me"
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-600 bg-gray-700 text-primary focus:ring-primary focus:ring-offset-gray-900"
                    />
                    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400">
                      Remember me
                    </label>
                  </div>
                  <div className="text-sm cursor-pointer">
                     <span className="font-medium text-primary hover:text-primary/80">
                      Forgot password?
                     </span>
                  </div>
                </>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="group relative flex w-full justify-center rounded-lg bg-primary px-3 py-3 text-sm font-semibold text-white hover:bg-primary/90 transition-colors shadow-[0_0_15px_rgba(139,92,246,0.2)] disabled:opacity-70 flex items-center justify-center"
            >
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {isSignup ? 'Create Account' : 'Sign in'}
            </button>

            <div className="relative mt-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-background px-2 text-gray-500">Or continue with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 hover:bg-white/10 transition-colors">
                <Github className="h-4 w-4" /> Github
              </button>
              <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 hover:bg-white/10 transition-colors">
                <Twitter className="h-4 w-4" /> Twitter
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
