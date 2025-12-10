import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

interface ComingSoonProps {
  onClose: () => void;
}

const ComingSoon: React.FC<ComingSoonProps> = ({ onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#F5F5F7] text-black"
    >
      <button 
        onClick={onClose}
        className="absolute top-8 right-8 p-2 rounded-full bg-white hover:bg-gray-200 transition-colors"
      >
        <X size={24} />
      </button>

      <div className="text-center">
        <h2 className="text-6xl md:text-8xl font-serif mb-6">Coming Soon</h2>
        <p className="text-gray-500 text-xl md:text-2xl max-w-md mx-auto leading-relaxed">
          We're currently working on this case study. Check back shortly for the full story.
        </p>
        <button 
          onClick={onClose}
          className="mt-12 px-8 py-3 rounded-full bg-black text-white font-medium hover:bg-gray-800 transition-all"
        >
          Back to Home
        </button>
      </div>
    </motion.div>
  );
};

export default ComingSoon;