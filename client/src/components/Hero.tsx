import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import TypewriterEffect from './TypewriterEffect';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663578463413/fn7t4qdxmiMGCSg5cJGob6/hero-professional-K3AeYojbvtxhfqebw6GCwS.webp"
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background/80 backdrop-blur-lg" />
      </div>

      {/* Content */}
      <motion.div
        className="container relative z-10 text-center max-w-4xl mx-auto px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground mb-6">
            Creative <TypewriterEffect words={['Portfolio', 'Showcase', 'Experience']} speed={80} />
          </h1>
        </motion.div>

        <motion.div variants={itemVariants}>
          <p className="text-lg md:text-xl text-foreground/80 mb-8 max-w-2xl mx-auto">
            Showcasing professional work and creative excellence. Explore a collection of carefully crafted projects that demonstrate quality, innovation, and attention to detail.
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#portfolio"
            className="px-8 py-3 bg-accent/90 backdrop-blur-md text-accent-foreground rounded-lg font-semibold hover:shadow-2xl hover:bg-accent transition-all border border-accent/30"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Portfolio
          </motion.a>
          <motion.a
            href="#contact"
            className="px-8 py-3 border-2 border-accent/50 text-accent rounded-lg font-semibold hover:bg-accent/10 backdrop-blur-md transition-all hover:border-accent"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get in Touch
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="text-accent" size={28} />
      </motion.div>

      {/* Curved Divider */}
      <svg
        className="absolute bottom-0 left-0 right-0 z-20"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z"
          fill="currentColor"
          className="text-background"
        />
      </svg>
    </section>
  );
}
