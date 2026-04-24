import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface ParallaxHeroProps {
  philosophy: string;
  subtitle?: string;
  onExplore?: () => void;
}

export default function ParallaxHero({ philosophy, subtitle, onExplore }: ParallaxHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.5]);

  return (
    <div ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-card to-background">
      {/* Animated background elements */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          y,
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(212, 165, 116, 0.1) 0%, transparent 50%)',
        }}
      />

      <motion.div
        className="absolute inset-0 opacity-10"
        style={{
          y: useTransform(scrollY, [0, 300], [0, -100]),
          backgroundImage: 'radial-gradient(circle at 80% 80%, rgba(212, 165, 116, 0.1) 0%, transparent 50%)',
        }}
      />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 container mx-auto px-4 text-center"
      >
        {/* Entrance animation for main heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-8"
        >
          <h1 className="text-serif text-6xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 leading-tight">
            Immersive
            <br />
            <span className="text-accent">Portfolio</span>
          </h1>
        </motion.div>

        {/* Philosophy statement with staggered animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="mb-8 max-w-3xl mx-auto"
        >
          <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed font-light">
            {philosophy}
          </p>
        </motion.div>

        {/* Subtitle */}
        {subtitle && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="mb-12"
          >
            <p className="text-lg text-foreground/60">{subtitle}</p>
          </motion.div>
        )}

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
        >
          <motion.button
            onClick={onExplore}
            className="px-8 py-4 bg-accent text-accent-foreground rounded-lg font-semibold text-lg smooth-transition hover:shadow-lg hover:scale-105"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore My Journey
          </motion.button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm text-foreground/60">Scroll to explore</p>
            <svg
              className="w-6 h-6 text-accent"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </motion.div>
      </motion.div>

      {/* Decorative divider at bottom */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent"
        style={{ opacity: useTransform(scrollY, [0, 200], [0, 1]) }}
      />
    </div>
  );
}
