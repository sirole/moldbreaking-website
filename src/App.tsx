import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BrainWaveBackground from './components/BrainWaveBackground';
import CustomCursor from './components/CustomCursor';
import Home from './pages/Home';
import Business from './pages/Business';
import Vision2030 from './pages/Vision2030';
import Careers from './pages/Careers';
import About from './pages/About';
import Contact from './pages/Contact';
import News from './pages/News';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import CookiePolicy from './pages/CookiePolicy';
import Brands from './pages/Brands';
import Creators from './pages/Creators';

const routeTitles: Record<string, string> = {
  '/': 'MoldBreaking | An Emotional Tech Company — TikTokで磨いた知見を、UQIYOで暮らしへ',
  '/business': '事業概要 | MoldBreaking',
  '/brands': 'BRANDS ブランド支援 | MoldBreaking',
  '/creators': 'CREATORS クリエイター | MoldBreaking',
  '/vision2030': 'MoldBreaking 2030 Vision | 売上500億円・NASDAQ上場へ',
  '/news': 'NEWS | MoldBreaking',
  '/about': 'ABOUT 会社概要 | MoldBreaking',
  '/careers': 'CAREER 採用情報 | MoldBreaking',
  '/contact': 'お問い合せ | MoldBreaking',
  '/privacy-policy': 'プライバシーポリシー | MoldBreaking',
  '/terms-of-service': '利用規約 | MoldBreaking',
  '/cookie-policy': 'クッキーポリシー | MoldBreaking',
};

const RouteMeta = () => {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.title = routeTitles[location.pathname] || routeTitles['/'];
  }, [location.pathname]);
  return null;
};

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-dark overflow-x-hidden">
        <RouteMeta />
        <BrainWaveBackground />
        <CustomCursor />
        <Navbar />

        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/business" element={<Business />} />
            <Route path="/vision2030" element={<Vision2030 />} />
            {/* Legacy routes redirect */}
            <Route path="/vision2035" element={<Navigate to="/vision2030" replace />} />
            <Route path="/ai" element={<Navigate to="/business" replace />} />
            <Route path="/products" element={<Navigate to="/business" replace />} />
            <Route path="/services" element={<Navigate to="/business" replace />} />

            <Route path="/careers" element={<Careers />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/news" element={<News />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/brands" element={<Brands />} />
            <Route path="/creators" element={<Creators />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
