import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { Internship } from '@shared/types';
import BentoGrid from './BentoGrid';

interface DetailViewProps {
  internship: Internship;
  isOpen: boolean;
  onClose: () => void;
  expandedFrom?: DOMRect;
}

export default function DetailView({
  internship,
  isOpen,
  onClose,
  expandedFrom,
}: DetailViewProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Apply dynamic background theme
  useEffect(() => {
    if (isOpen) {
      const root = document.documentElement;
      root.style.setProperty('--detail-bg-color', internship.themeColor || '#D4A574');
      root.style.setProperty('--detail-accent-color', internship.themeAccent || '#FFFFFF');
    }
  }, [isOpen, internship]);

  const handleClose = () => {
    setIsAnimating(true);
    setTimeout(() => {
      onClose();
      setIsAnimating(false);
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            transition={{ duration: 0.3 }}
          />

          {/* Detail Panel */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleClose}
          >
            <motion.div
              className="w-full h-full md:h-[90vh] md:max-w-5xl bg-card rounded-2xl overflow-hidden shadow-2xl flex flex-col"
              initial={{
                opacity: 0,
                scale: 0.9,
                ...(expandedFrom && {
                  x: expandedFrom.left + expandedFrom.width / 2 - window.innerWidth / 2,
                  y: expandedFrom.top + expandedFrom.height / 2 - window.innerHeight / 2,
                }),
              }}
              animate={{
                opacity: 1,
                scale: 1,
                x: 0,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
                ...(expandedFrom && {
                  x: expandedFrom.left + expandedFrom.width / 2 - window.innerWidth / 2,
                  y: expandedFrom.top + expandedFrom.height / 2 - window.innerHeight / 2,
                }),
              }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header with theme background */}
              <motion.div
                className="relative h-48 md:h-64 overflow-hidden"
                style={{
                  backgroundColor: internship.themeColor || '#D4A574',
                  backgroundImage: internship.backgroundGradient
                    ? `linear-gradient(135deg, ${internship.themeColor || '#D4A574'}, ${internship.backgroundGradient})`
                    : undefined,
                }}
              >
                {/* Close button */}
                <motion.button
                  onClick={handleClose}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white smooth-transition"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <X size={24} />
                </motion.button>

                {/* Company info overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 bg-gradient-to-t from-black/60 to-transparent">
                  <h1 className="text-serif text-4xl md:text-5xl font-bold text-white mb-2">
                    {internship.company}
                  </h1>
                  <p className="text-white/90 text-lg md:text-xl">{internship.title}</p>
                </div>
              </motion.div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto">
                <div className="p-6 md:p-8">
                  {/* Overview section */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-8"
                  >
                    <h2 className="text-serif text-2xl font-bold text-foreground mb-4">
                      Overview
                    </h2>
                    <p className="text-foreground/70 leading-relaxed mb-4">
                      {internship.description}
                    </p>
                    {internship.philosophy && (
                      <blockquote className="border-l-4 border-accent pl-4 italic text-foreground/60">
                        {internship.philosophy}
                      </blockquote>
                    )}
                  </motion.div>

                  {/* Meta information */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 p-4 bg-background rounded-lg"
                  >
                    <div>
                      <p className="text-sm text-foreground/60 mb-1">Location</p>
                      <p className="text-foreground font-semibold">{internship.location}</p>
                    </div>
                    <div>
                      <p className="text-sm text-foreground/60 mb-1">Start Date</p>
                      <p className="text-foreground font-semibold">
                        {new Date(internship.startDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-foreground/60 mb-1">End Date</p>
                      <p className="text-foreground font-semibold">
                        {new Date(internship.endDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-foreground/60 mb-1">Duration</p>
                      <p className="text-foreground font-semibold">
                        {Math.ceil(
                          (new Date(internship.endDate).getTime() -
                            new Date(internship.startDate).getTime()) /
                            (1000 * 60 * 60 * 24)
                        )}{' '}
                        days
                      </p>
                    </div>
                  </motion.div>

                  {/* Bento Grid Dashboard */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mb-8"
                  >
                    <h2 className="text-serif text-2xl font-bold text-foreground mb-4">
                      Dashboard
                    </h2>
                    <BentoGrid internshipId={internship.id} />
                  </motion.div>

                  {/* Coming soon notice */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="p-4 bg-accent/10 border border-accent/20 rounded-lg text-center"
                  >
                    <p className="text-foreground/70">
                      Daily logs, achievements, and timeline coming soon
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
