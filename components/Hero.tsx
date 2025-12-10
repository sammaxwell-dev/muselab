import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CaseStudy } from '../types';

interface HeroProps {
  activeCase: CaseStudy;
  isMenuOpen: boolean;
}

const Hero: React.FC<HeroProps> = ({ activeCase, isMenuOpen }) => {
  // If menu is open, we fade out the main content
  const contentOpacity = isMenuOpen ? 0 : 1;

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-20">
      
      {/* Central Text Content */}
      <AnimatePresence mode="wait">
        {!isMenuOpen && (
          <motion.div
            key={activeCase.id}
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -30, filter: 'blur(10px)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-4xl px-6"
          >
            {activeCase.subtitle && (
              <h3 className="text-lg md:text-xl font-medium mb-4 text-white/80 tracking-wide">
                {activeCase.subtitle}
              </h3>
            )}
            
            <h1 
              className={`text-6xl md:text-8xl lg:text-9xl mb-8 font-serif leading-tight tracking-tight
                ${activeCase.theme === 'light' ? 'text-gray-900' : 'text-white'}
              `}
            >
              {activeCase.title === 'We make interfaces' ? (
                <>
                  We make <br/> <span className="italic">interfaces</span>
                </>
              ) : (
                activeCase.title
              )}
            </h1>

            {activeCase.id === 'intro' && (
              <p className="text-lg md:text-xl text-white/70 max-w-xl mx-auto leading-relaxed">
                {activeCase.description}
              </p>
            )}
            
            {activeCase.id !== 'intro' && (
                <div className="overflow-hidden">
                     <motion.p 
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className={`text-xl md:text-2xl font-light ${activeCase.theme === 'light' ? 'text-gray-800' : 'text-white/90'}`}
                    >
                        {activeCase.description}
                    </motion.p>
                </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Images (Phone Mockups, etc) */}
      <AnimatePresence>
        {!isMenuOpen && activeCase.foregroundImage && (
          <motion.div
             key={`img-${activeCase.id}`}
             initial={{ opacity: 0, x: 100, rotate: 10 }}
             animate={{ opacity: 1, x: 0, rotate: 0 }}
             exit={{ opacity: 0, x: 100, rotate: 5 }}
             transition={{ duration: 0.8, ease: "circOut" }}
             className="absolute right-[5%] top-1/2 -translate-y-1/2 w-[300px] md:w-[400px] h-auto z-30 hidden lg:block"
          >
            <div className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
                 <img 
                   src={activeCase.foregroundImage} 
                   alt="Project Preview" 
                   className="w-full h-full object-cover"
                 />
                 {/* Glass overlay for mockup feel */}
                 <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Hero;