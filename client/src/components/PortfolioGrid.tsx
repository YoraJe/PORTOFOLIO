import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: 'Luxury Brand Identity',
    category: 'Branding',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663578463413/fn7t4qdxmiMGCSg5cJGob6/hero-beauty-Zbwfab4Rng8HvGk5abn7WZ.webp',
    description: 'Complete brand identity design for a luxury beauty brand',
  },
  {
    id: 2,
    title: 'Professional Portfolio',
    category: 'Web Design',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663578463413/fn7t4qdxmiMGCSg5cJGob6/hero-professional-K3AeYojbvtxhfqebw6GCwS.webp',
    description: 'Responsive portfolio website with modern animations',
  },
  {
    id: 3,
    title: 'Beauty Campaign',
    category: 'Photography',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663578463413/fn7t4qdxmiMGCSg5cJGob6/hero-beauty-Zbwfab4Rng8HvGk5abn7WZ.webp',
    description: 'High-end beauty product photography and styling',
  },
  {
    id: 4,
    title: 'Corporate Design',
    category: 'Design',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663578463413/fn7t4qdxmiMGCSg5cJGob6/hero-professional-K3AeYojbvtxhfqebw6GCwS.webp',
    description: 'Corporate identity and marketing materials',
  },
  {
    id: 5,
    title: 'Wellness Brand',
    category: 'Branding',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663578463413/fn7t4qdxmiMGCSg5cJGob6/hero-beauty-Zbwfab4Rng8HvGk5abn7WZ.webp',
    description: 'Holistic wellness brand development and packaging',
  },
  {
    id: 6,
    title: 'Digital Experience',
    category: 'Web Design',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663578463413/fn7t4qdxmiMGCSg5cJGob6/hero-professional-K3AeYojbvtxhfqebw6GCwS.webp',
    description: 'Interactive web experience with smooth animations',
  },
];

export default function PortfolioGrid() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="portfolio" className="py-20 md:py-32 bg-background">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Featured <span className="text-accent">Work</span>
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {portfolioItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="group cursor-pointer"
              whileHover={{ y: -8 }}
              onClick={() => alert(`Project details for "${item.title}" will be available soon!`)}
            >
              <div className="relative overflow-hidden rounded-lg bg-card shadow-lg hover:shadow-2xl transition-shadow duration-300 h-64 md:h-72">
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content */}
                <motion.div
                  className="absolute inset-0 flex flex-col justify-end p-6 text-white"
                  initial={{ y: 20, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mb-3">
                    <span className="inline-block px-3 py-1 bg-accent text-accent-foreground text-sm font-semibold rounded-full mb-2">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-white/90 mb-4">{item.description}</p>
                  <motion.div
                    className="flex items-center gap-2 text-white"
                    whileHover={{ x: 4 }}
                  >
                    <span className="text-sm font-semibold">View Project</span>
                    <ExternalLink size={16} />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
