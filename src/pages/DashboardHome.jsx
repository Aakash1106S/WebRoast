import { useState, useEffect, useContext } from 'react';
import { Users, Clock, MousePointerClick, ArrowUpRight, ArrowDownRight, Loader2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import AuthContext from '../context/AuthContext';
import axios from 'axios';

export default function DashboardHome() {
  const { user } = useContext(AuthContext);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/analytics/overview');
        setDashboardData(data.data);
      } catch (error) {
        console.error('Error fetching overview', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchOverview();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full mt-20">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (!dashboardData) return <div className="text-white mt-10">No data available</div>;

  const stats = [
    { name: 'Total Visitors', value: dashboardData.visitors.toLocaleString(), change: '+20.1%', trend: 'up', icon: Users },
    { name: 'Avg. Session', value: dashboardData.avgSessionDuration, change: '+4.5%', trend: 'up', icon: Clock },
    { name: 'Bounce Rate', value: `${dashboardData.bounceRate}%`, change: '-1.4%', trend: 'down', icon: MousePointerClick },
  ];

  return (
    <div className="space-y-6 flex flex-col h-full mt-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
        <div>
           <h1 className="text-2xl font-bold text-white">Overview Stats</h1>
           <p className="text-gray-400 text-sm mt-1">Welcome back, {user?.name}</p>
        </div>
        <div className="flex gap-2 mt-4 md:mt-0">
          <button className="px-4 py-2 text-sm bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition">7 Days</button>
          <button className="px-4 py-2 text-sm bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition">30 Days</button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="glass rounded-xl p-6 border border-white/10 relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl rounded-full opacity-20 group-hover:opacity-40 transition-opacity ${stat.trend === 'up' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
            
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                <stat.icon className="w-5 h-5 text-gray-400" />
              </div>
              <div className={`flex items-center gap-1 text-sm font-medium ${stat.trend === 'up' ? 'text-emerald-400' : 'text-rose-400'}`}>
                {stat.trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                {stat.change}
              </div>
            </div>
            
            <div className="relative z-10">
              <h3 className="text-sm font-medium text-gray-400 mb-1">{stat.name}</h3>
              <p className="text-3xl font-bold text-white tracking-tight">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="glass rounded-xl border border-white/10 p-6 h-[400px]">
        <h3 className="text-lg font-semibold text-white mb-6">Traffic Overview</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={dashboardData.chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="name" stroke="#6b7280" tickLine={false} axisLine={false} />
            <YAxis stroke="#6b7280" tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(11, 11, 15, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
              itemStyle={{ color: '#fff' }}
            />
            <Area type="monotone" dataKey="visitors" stroke="#8B5CF6" strokeWidth={2} fillOpacity={1} fill="url(#colorVisitors)" />
            <Area type="monotone" dataKey="sessions" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#colorSessions)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
