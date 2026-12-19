import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SmoothScrollProvider } from './components/common/SmoothScrollProvider';
import { ScrollToTop } from './components/common/ScrollToTop';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { FloatingWhatsApp } from './components/common/FloatingWhatsApp';

// Page components
import { Home } from './pages/Home';
import { AboutUs } from './pages/AboutUs';
import { Galleries } from './pages/Galleries';
import { ContactUs } from './pages/ContactUs';

export default function App() {
  return (
    <Router>
      <SmoothScrollProvider>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-[#FAF6EE] text-[#292821] font-sans selection:bg-[#B69A65]/30 selection:text-[#18291F]">
          
          {/* Global Header Navigation */}
          <Navbar />

          {/* Main Page Routes */}
          <main className="flex-grow" role="main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/gallery" element={<Galleries />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Persistent Floating WhatsApp Quick Button */}
          <FloatingWhatsApp />

          {/* Global Site Footer */}
          <Footer />
        </div>
      </SmoothScrollProvider>
    </Router>
  );
}
