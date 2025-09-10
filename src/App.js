import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import mixpanel from "mixpanel-browser";
import { useEffect } from "react";
import './App.css';

// Pages
const ForSuppliers = () => <h2>For Suppliers</h2>;
const NewConcepts = () => <h2>New Product Concepts</h2>;
const Courses = () => <h2>Online Courses</h2>;
const ExpertTeam = () => <h2>Join Expert Team</h2>;
const About = () => <h2>About SpecialChem</h2>;
const Career = () => <h2>Career</h2>;

// Track page views
function usePageTracking() {
  const location = useLocation();

  useEffect(() => {
    const pageName = location.pathname.substring(1) || 'suppliers';
    const pageTitle = getPageTitle(pageName);
    
    mixpanel.track("Page View", {
      page: location.pathname,
      pageName: pageTitle,
      timestamp: new Date().toISOString()
    });
  }, [location]);
}

// Get the page title based on the route
function getPageTitle(route) {
  const titles = {
    'suppliers': 'For Suppliers',
    'concepts': 'New Product Concepts',
    'courses': 'Online Courses',
    'expert-team': 'Join Expert Team',
    'about': 'About SpecialChem',
    'career': 'Career'
  };
  return titles[route] || 'For Suppliers';
}

// Navigation item click handler
function handleNavClick(pageName) {
  mixpanel.track("Navigation Click", {
    item: pageName,
    timestamp: new Date().toISOString()
  });
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  usePageTracking();

  return (
    <div className="app-container">
      <nav className="navigation">
        <Link to="/suppliers" className="nav-item" onClick={() => handleNavClick('For Suppliers')}>
          <span className="icon">🏢</span>
          <span>For Suppliers</span>
        </Link>
        <Link to="/concepts" className="nav-item" onClick={() => handleNavClick('New Product Concepts')}>
          <span className="icon">💡</span>
          <span>New product concepts</span>
        </Link>
        <Link to="/courses" className="nav-item" onClick={() => handleNavClick('Online Courses')}>
          <span className="icon">📚</span>
          <span>Online Courses</span>
        </Link>
        <Link to="/expert-team" className="nav-item" onClick={() => handleNavClick('Join Expert Team')}>
          <span className="icon">👥</span>
          <span>Join Expert team</span>
        </Link>
        <Link to="/about" className="nav-item" onClick={() => handleNavClick('About SpecialChem')}>
          <span className="icon">ℹ️</span>
          <span>About SpecialChem</span>
        </Link>
        <Link to="/career" className="nav-item" onClick={() => handleNavClick('Career')}>
          <span className="icon">💼</span>
          <span>Career</span>
        </Link>
      </nav>

      <div className="content">
        <Routes>
          <Route path="/" element={<ForSuppliers />} />
          <Route path="/suppliers" element={<ForSuppliers />} />
          <Route path="/concepts" element={<NewConcepts />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/expert-team" element={<ExpertTeam />} />
          <Route path="/about" element={<About />} />
          <Route path="/career" element={<Career />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
