import { useState } from 'react';
import { motion } from 'framer-motion';
import ParallaxHero from '@/components/ParallaxHero';
import WorldMap from '@/components/WorldMap';
import { trpc } from '@/lib/trpc';
import type { Internship as InternshipType } from '@shared/types';

export default function Internship() {
  const [selectedInternship, setSelectedInternship] = useState<InternshipType | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  // Fetch internships from tRPC
  const { data: internships = [], isLoading, error } = trpc.internships.list.useQuery();

  const handleSelectInternship = (internship: InternshipType) => {
    setSelectedInternship(internship);
    setIsExpanded(true);
  };

  const handleCloseDetail = () => {
    setIsExpanded(false);
    setTimeout(() => setSelectedInternship(null), 300);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-foreground/60">Loading internship data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-destructive mb-2">Error loading internships</p>
          <p className="text-foreground/60 text-sm">{error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Entry Experience: Parallax Hero */}
      <ParallaxHero
        philosophy="Transforming ideas into impact through continuous learning, collaboration, and innovation."
        subtitle="Explore my professional journey across multiple internships and organizations"
        onExplore={() => {
          const mapSection = document.getElementById('map-section');
          mapSection?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* World Map Section */}
      <section id="map-section" className="scroll-mt-20">
        {internships.length > 0 ? (
          <WorldMap
            internships={internships}
            onSelectInternship={handleSelectInternship}
            selectedId={selectedInternship?.id}
          />
        ) : (
          <div className="py-20 bg-card">
            <div className="container mx-auto px-4 text-center">
              <p className="text-foreground/60">No internships found. Start by adding your first internship!</p>
            </div>
          </div>
        )}
      </section>

      {/* Detail View Modal - Coming Soon */}
      {isExpanded && selectedInternship && (
        <motion.div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleCloseDetail}
        >
          <motion.div
            className="bg-card rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-serif text-4xl font-bold text-foreground mb-2">
                    {selectedInternship.company}
                  </h1>
                  <p className="text-lg text-foreground/60">{selectedInternship.title}</p>
                </div>
                <button
                  onClick={handleCloseDetail}
                  className="text-foreground/60 hover:text-foreground transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="prose prose-invert max-w-none">
                <p className="text-foreground/80 mb-6">{selectedInternship.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-background rounded-lg">
                  <div>
                    <p className="text-sm text-foreground/60">Location</p>
                    <p className="text-foreground font-semibold">{selectedInternship.location}</p>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">Duration</p>
                    <p className="text-foreground font-semibold">
                      {new Date(selectedInternship.startDate).toLocaleDateString()} -{' '}
                      {new Date(selectedInternship.endDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <p className="text-foreground/70 italic">{selectedInternship.philosophy}</p>
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-sm text-foreground/60 text-center">
                  Full detail view coming soon with tasks, mood tracker, and achievements
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
