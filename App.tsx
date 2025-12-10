import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Moon, Sun, X } from 'lucide-react';
import Sidebar from './components/Sidebar';
import MenuOverlay from './components/MenuOverlay';
import Hero from './components/Hero';
import ComingSoon from './components/ComingSoon';
import { CASE_STUDIES } from './constants';
import { CaseStudy } from './types';

const App: React.FC = () => {
  const [activeCaseId, setActiveCaseId] = useState<string>('intro');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [time, setTime] = useState('');

  // Find current case data
  const activeCase = CASE_STUDIES.find(c => c.id === activeCaseId) || CASE_STUDIES[0];

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }).replace(/\s[AP]M/, ''));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const toggleMenu = () => {
    if (showComingSoon) {
      setShowComingSoon(false);
      return;
    }
    setIsMenuOpen(!isMenuOpen);
  };

  // Handler for Sidebar (Main Page Slider)
  const handleSidebarSelect = (id: string) => {
    setActiveCaseId(id);
  };

  // Handler for Menu (Opens Coming Soon)
  const handleMenuNavigate = (id: string) => {
    // Instead of changing the background, we open the "Coming Soon" page
    setShowComingSoon(true);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black font-sans selection:bg-blue-500 selection:text-white">

      {/* Background Layer (Main Page) */}
      <AnimatePresence mode="popLayout">
        {!isMenuOpen && !showComingSoon && (
          <motion.div
            key={activeCase.bgImage}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.6, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-0"
          >
            <img
              src={activeCase.bgImage}
              alt="Background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" /> {/* Dim overlay */}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header UI */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-8 py-6 flex justify-between items-center text-sm font-medium tracking-wide">

        {/* Menu Button */}
        <button
          onClick={toggleMenu}
          className={`px-4 py-2 rounded-full border transition-all duration-300 backdrop-blur-sm flex items-center gap-2 relative z-50
              ${(isMenuOpen || showComingSoon)
              ? 'bg-[#E5E5E7] border-transparent text-black hover:bg-[#D4D4D6] shadow-sm'
              : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
            }
            `}
        >
          {(isMenuOpen || showComingSoon) ? (
            <>
              <span>Close</span>
              <X size={14} />
            </>
          ) : 'Menu'}
        </button>

        {/* Logo */}
        <div className={`absolute left-1/2 -translate-x-1/2 text-xl font-bold tracking-tight transition-colors duration-500 z-50 ${(isMenuOpen || showComingSoon) ? 'text-black' : 'text-white'}`}>
          Metalab
        </div>

        {/* Right Actions */}
        <div className={`flex items-center gap-4 md:gap-6 transition-colors duration-500 z-50 ${(isMenuOpen || showComingSoon) ? 'text-black' : 'text-white'}`}>
          <span className="hidden md:block opacity-70 uppercase tracking-widest text-xs">
            LDN {time} AM
          </span>
          <button className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors
                 ${(isMenuOpen || showComingSoon) ? 'bg-gray-200 text-black hover:bg-gray-300' : 'bg-white/10 text-white hover:bg-white/20'}
            `}>
            <Moon size={14} fill="currentColor" className="opacity-50" />
          </button>
          <button className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors
                 ${(isMenuOpen || showComingSoon) ? 'border-gray-300 hover:bg-gray-200' : 'border-white/20 hover:bg-white/20'}
            `}>
            <Mail size={14} />
          </button>
        </div>
      </header>

      {/* Sidebar Navigation (Visible only when menu/coming soon are closed) */}
      <Sidebar
        activeId={activeCaseId}
        onSelect={handleSidebarSelect}
        onOpenProject={handleMenuNavigate}
        isMenuOpen={isMenuOpen || showComingSoon}
      />

      {/* Main Content Area */}
      <Hero activeCase={activeCase} isMenuOpen={isMenuOpen || showComingSoon} />

      {/* Full Screen Menu */}
      <MenuOverlay
        isOpen={isMenuOpen && !showComingSoon}
        onNavigate={handleMenuNavigate}
        onClose={() => setIsMenuOpen(false)}
      />

      {/* Coming Soon Page */}
      <AnimatePresence>
        {showComingSoon && (
          <ComingSoon onClose={() => setShowComingSoon(false)} />
        )}
      </AnimatePresence>

    </div>
  );
};

export default App;