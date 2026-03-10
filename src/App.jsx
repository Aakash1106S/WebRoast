import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import DashboardLayout from './components/layout/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import GeoInsights from './pages/GeoInsights';
import DetailedAnalytics from './pages/DetailedAnalytics';
import WebsiteAnalysis from './pages/WebsiteAnalysis';
import Settings from './pages/Settings';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background font-sans">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Login />} /> {/* Using same component for now */}
          
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardHome />} />
            <Route path="/analysis" element={<WebsiteAnalysis />} />
            <Route path="/geo" element={<GeoInsights />} />
            <Route path="/analytics" element={<DetailedAnalytics />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
