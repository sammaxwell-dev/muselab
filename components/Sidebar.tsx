import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CASE_STUDIES } from '../constants';

interface SidebarProps {
  activeId: string;
  onSelect: (id: string) => void;
  onOpenProject: (id: string) => void;
  isMenuOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activeId, onSelect, onOpenProject, isMenuOpen }) => {
  // Filter out the 'intro' case for the list
  const items = CASE_STUDIES.filter(c => c.id !== 'intro');

  return (
    <AnimatePresence>
      {!isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="fixed left-4 top-[40%] -translate-y-1/2 z-30 flex flex-col items-start gap-2"
        >
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => onOpenProject(item.id)}
              onMouseEnter={() => onSelect(item.id)}
              className="relative group focus:outline-none"
            >
              <div
                className={`
                  relative z-10 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                  ${activeId === item.id
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white'
                  }
                `}
              >
                {item.label}
              </div>

              {/* Active Pill Background Indicator */}
              {activeId === item.id && (
                <motion.div
                  layoutId="activePill"
                  className="absolute inset-0 rounded-full border border-white/20 bg-white/10 backdrop-blur-md"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}

          <button className="mt-2 px-4 py-2 rounded-full text-sm font-medium border border-white/10 text-gray-400 hover:bg-white/10 hover:text-white transition-colors duration-300">
            All Work
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;