          <Route path="/work/:slug" element={<WorkDetailPage />} />

import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import App from './App';
import HomePage from './pages/HomePage';
import WorkPage from './pages/WorkPage';
import WorkDetailPage from './pages/WorkDetailPage';
import ExperiencePage from './pages/ExperiencePage';
import ContactPage from './pages/ContactPage';

const seoByPath: Record<string, { title: string; description: string; canonical: string }> = {
  '/': {
    title: 'Magicvibe | Graphic Design Studio',
    description: 'Magicvibe is a design studio creating bold brand identities, immersive digital experiences, and visual systems that help businesses stand out.',
    canonical: 'https://magicvibe.in/'
  },
  '/home': {
    title: 'Magicvibe | Graphic Design Studio',
    description: 'Magicvibe is a design studio creating bold brand identities, immersive digital experiences, and visual systems that help businesses stand out.',
    canonical: 'https://magicvibe.in/'
  },
  '/work': {
    title: 'Magicvibe | Work',
    description: 'Explore Magicvibe’s portfolio of branding, digital design, and creative systems built to help businesses grow with clarity and impact.',
    canonical: 'https://magicvibe.in/work'
  },
  '/contact': {
    title: 'Magicvibe | Contact',
    description: 'Get in touch with Magicvibe for branding, website design, campaign visuals, and creative partnerships.',
    canonical: 'https://magicvibe.in/contact'
  },
  '/experience': {
    title: 'Magicvibe | Experience',
    description: 'See how Magicvibe crafts thoughtful design systems, polished brand experiences, and high-impact creative work.',
    canonical: 'https://magicvibe.in/'
  }
};

const setMetaTag = (name: string, content: string) => {
  let meta = document.querySelector(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', name);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
};

const setCanonicalLink = (href: string) => {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
};

const updateSeoTags = (pathname: string) => {
  const normalizedPath = pathname.startsWith('/work/') ? '/work' : pathname;
  const page = seoByPath[normalizedPath] ?? seoByPath['/'];

  document.title = page.title;
  setMetaTag('description', page.description);
  setMetaTag('robots', 'index, follow');
  setCanonicalLink(page.canonical);
};

// ScrollToTop component - scrolls to top on route change
const ScrollToTop: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    updateSeoTags(location.pathname);
  }, [location.key, location.pathname, location.search, location.hash]);

  return null;
};

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <Router>
      <div className="min-h-screen bg-[#1C1C1C] text-[#ECE8DF] selection:bg-[#ECE8DF] selection:text-[#1C1C1C] overflow-x-hidden">
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<WorkDetailPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </div>
    </Router>
  </React.StrictMode>
);

