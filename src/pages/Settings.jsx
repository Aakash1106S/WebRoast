import { useState } from 'react';
import { Key, User, CreditCard, Copy, CheckCircle2 } from 'lucide-react';

export default function Settings() {
  const [apiKeyParam] = useState('wr_live_xxxxxxxxxxxxxxxxxxxxxxxx');
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');

  const copyApiKey = () => {
    navigator.clipboard.writeText(apiKeyParam);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 mt-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Manage your account, billing, and API preferences.</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-white/10 pb-[1px]">
        {['profile', 'api', 'billing'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium capitalize border-b-2 transition-colors ${
              activeTab === tab
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-400 hover:text-white hover:border-white/30'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {activeTab === 'profile' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="glass rounded-xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-primary" /> Profile Management
              </h3>
              <div className="space-y-4 max-w-lg">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                  <input type="text" defaultValue="Kalvium User" className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:ring-1 focus:ring-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                  <input type="email" defaultValue="kalvium@example.com" className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:ring-1 focus:ring-primary outline-none" />
                </div>
                <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'api' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="glass rounded-xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Key className="w-5 h-5 text-primary" /> API Configuration
              </h3>
              <p className="text-sm text-gray-400 mb-6 max-w-2xl">
                Use this API key to authenticate your requests. Do not share your API key with others or expose it in client-side code.
              </p>
              
              <div className="max-w-lg">
                <label className="block text-sm font-medium text-gray-400 mb-1">Live Secret Key</label>
                <div className="flex items-center gap-2">
                  <input
                    type="password"
                    defaultValue={apiKeyParam}
                    readOnly
                    className="flex-1 bg-black/40 border border-white/10 rounded-lg py-2 px-3 text-gray-400 font-mono tracking-widest outline-none"
                  />
                  <button
                    onClick={copyApiKey}
                    className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-400 hover:text-white transition-colors flex items-center justify-center w-10 h-10"
                    title="Copy API Key"
                  >
                    {copied ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5 text-primary" />}
                  </button>
                </div>
                <div className="mt-4">
                  <button className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Roll Key
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'billing' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="glass rounded-xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary" /> Subscription & Billing
              </h3>
              
              <div className="flex items-center justify-between p-4 bg-primary/10 border border-primary/20 rounded-lg max-w-2xl mb-6 shadow-[0_0_15px_rgba(139,92,246,0.1)]">
                <div>
                  <h4 className="text-white font-medium">Pro Plan</h4>
                  <p className="text-sm text-primary">$29.00 / month</p>
                </div>
                <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-wider">
                  Active
                </span>
              </div>
              
              <div className="space-y-4 max-w-2xl">
                <div className="flex items-center justify-between py-3 border-b border-white/5">
                  <div>
                    <p className="text-white font-medium text-sm">Auto-renew subscription</p>
                    <p className="text-xs text-gray-500 mt-1">Automatically renew your plan each billing cycle.</p>
                  </div>
                  {/* Toggle switch mockup */}
                  <div className="w-11 h-6 bg-primary rounded-full relative cursor-pointer border border-primary/50 shadow-[0_0_10px_rgba(139,92,246,0.4)]">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                  </div>
                </div>
                <div className="pt-2 flex gap-4">
                  <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Update Payment Method
                  </button>
                  <button className="text-gray-400 hover:text-white px-4 py-2 text-sm font-medium transition-colors">
                    View Invoices
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
