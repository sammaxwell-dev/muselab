import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { NEWS_ITEMS, CASE_STUDIES } from '../constants';

interface MenuOverlayProps {
  isOpen: boolean;
  onNavigate: (id: string) => void;
  onClose: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { 
      duration: 0.4,
      when: "beforeChildren",
      staggerChildren: 0.05
    }
  },
  exit: { 
    opacity: 0,
    transition: { duration: 0.3 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

const MenuOverlay: React.FC<MenuOverlayProps> = ({ isOpen, onNavigate, onClose }) => {
  // Filter out intro for the list
  const cases = CASE_STUDIES.filter(c => c.id !== 'intro');
  
  // Local state for hover preview. Default to the first actual case study or specific one.
  const [hoveredCaseId, setHoveredCaseId] = useState<string>(cases[0].id);

  const activePreviewCase = cases.find(c => c.id === hoveredCaseId) || cases[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={containerVariants}
          className="fixed inset-0 z-40 bg-[#F5F5F7] text-black overflow-hidden flex flex-col items-center justify-center"
        >
          {/* Main Content Grid - Centered vertically via h-full and items-center in parent, but let's use flex-1 to fill space and center content group */}
          <div className="w-full h-full px-6 md:px-12 flex items-center justify-center">
            <div className="w-full max-w-[1600px] flex gap-4 md:gap-12 lg:gap-24 h-[70vh]">
              
              {/* Col 1: Navigation Links */}
              <div className="flex flex-col justify-center gap-2 min-w-[220px] shrink-0">
                 {['What We Do', 'About Us', 'Latest News', 'Get in Touch'].map((text, idx) => (
                  <motion.div key={text} variants={itemVariants} className="group cursor-pointer relative w-fit">
                    <h2 className={`text-4xl md:text-5xl font-serif transition-colors duration-300 ${idx === 3 ? 'border-b-2 border-black pb-1' : ''} ${idx === 3 ? 'text-black' : 'text-gray-300 hover:text-black'}`}>
                      {text}
                    </h2>
                  </motion.div>
                ))}
              </div>

              {/* Col 2: Case Studies List */}
              <motion.div variants={itemVariants} className="flex flex-col justify-center gap-3 min-w-[160px] shrink-0">
                <h3 className="text-sm text-gray-400 mb-4 font-medium uppercase tracking-wider">Case Studies</h3>
                <div className="flex flex-col items-start gap-1">
                  {cases.map((item) => (
                    <button
                      key={item.id}
                      onMouseEnter={() => setHoveredCaseId(item.id)}
                      onClick={() => onNavigate(item.id)}
                      className={`
                        text-2xl md:text-3xl font-medium transition-all duration-200 w-full text-left
                        ${hoveredCaseId === item.id 
                          ? 'text-black translate-x-2' 
                          : 'text-gray-300 hover:text-gray-400'
                        }
                      `}
                    >
                      {item.label}
                    </button>
                  ))}
                  <button className="mt-4 text-sm font-medium text-gray-400 hover:text-black transition-colors uppercase tracking-wide">
                    All Work →
                  </button>
                </div>
              </motion.div>

              {/* Col 3: Feature Image (Preview based on hover) */}
              <motion.div variants={itemVariants} className="flex-grow hidden lg:block relative rounded-2xl overflow-hidden shadow-xl">
                 <AnimatePresence mode="popLayout">
                    <motion.img 
                      key={activePreviewCase.bgImage}
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      src={activePreviewCase.bgImage} 
                      alt="Preview"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                 </AnimatePresence>
                 {/* Overlay gradient */}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none">
                    <div className="absolute bottom-6 left-6 text-white">
                        <h3 className="text-2xl font-bold">{activePreviewCase.title}</h3>
                        <p className="text-white/80">{activePreviewCase.subtitle}</p>
                    </div>
                 </div>
              </motion.div>

              {/* Col 4: News Feed */}
              <motion.div variants={itemVariants} className="flex flex-col justify-center gap-3 w-full max-w-sm shrink-0">
                 <h3 className="text-sm text-gray-400 mb-2 font-medium uppercase tracking-wider">Latest News</h3>
                 <div className="flex flex-col gap-4 overflow-y-auto max-h-full pr-2">
                   {NEWS_ITEMS.map((item) => (
                     <div 
                       key={item.id} 
                       className="bg-white p-3 rounded-xl flex gap-4 group cursor-pointer hover:shadow-md transition-all duration-300"
                     >
                       <div className="w-16 h-16 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                         <img src={item.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                       </div>
                       <div className="flex flex-col flex-1 py-1">
                          <div className="flex justify-between items-start mb-1">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{item.date}</span>
                          </div>
                          <h3 className="text-sm font-medium leading-snug text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                            {item.title}
                          </h3>
                       </div>
                     </div>
                   ))}
                 </div>
              </motion.div>

            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MenuOverlay;