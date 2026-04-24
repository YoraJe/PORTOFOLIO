import { motion } from 'framer-motion';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import type { Internship } from '@shared/types';

interface CaseStudyCardProps {
  internship: Internship;
  onSelect: (internship: Internship) => void;
  isSelected?: boolean;
  index?: number;
}

export default function CaseStudyCard({
  internship,
  onSelect,
  isSelected = false,
  index = 0,
}: CaseStudyCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const startDate = new Date(internship.startDate);
  const endDate = new Date(internship.endDate);
  const duration = Math.ceil(
    (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(internship)}
      className={`relative overflow-hidden rounded-xl cursor-pointer smooth-transition h-96 ${
        isSelected
          ? 'ring-2 ring-accent shadow-2xl'
          : 'shadow-lg hover:shadow-2xl'
      }`}
    >
      {/* Background with theme color */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundColor: internship.themeColor || '#D4A574',
          backgroundImage: internship.backgroundGradient
            ? `linear-gradient(135deg, ${internship.themeColor || '#D4A574'}, ${internship.backgroundGradient})`
            : undefined,
        }}
        animate={{
          opacity: isHovered ? 0.9 : 1,
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-between p-6 text-white">
        {/* Top section */}
        <div>
          {/* Company Logo placeholder or icon */}
          <motion.div
            className="w-14 h-14 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4"
            animate={{
              scale: isHovered ? 1.1 : 1,
              backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.2)',
            }}
            transition={{ duration: 0.3 }}
          >
            {internship.logoUrl ? (
              <img
                src={internship.logoUrl}
                alt={internship.company}
                className="w-10 h-10 object-contain"
              />
            ) : (
              <span className="text-2xl font-bold">{internship.company[0]}</span>
            )}
          </motion.div>

          {/* Company name */}
          <h3 className="text-serif text-2xl font-bold mb-2 line-clamp-2">
            {internship.company}
          </h3>

          {/* Position */}
          <p className="text-white/90 text-sm font-medium mb-4">{internship.title}</p>

          {/* Description preview */}
          {internship.description && (
            <p className="text-white/70 text-sm line-clamp-2">
              {internship.description}
            </p>
          )}
        </div>

        {/* Bottom section */}
        <div>
          {/* Meta information */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-sm text-white/80">
              <MapPin size={16} />
              <span>{internship.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/80">
              <Calendar size={16} />
              <span>{duration} days</span>
            </div>
          </div>

          {/* CTA Button */}
          <motion.button
            className="w-full py-2 px-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg flex items-center justify-between text-white font-medium smooth-transition"
            animate={{
              backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.4)' : 'rgba(255, 255, 255, 0.2)',
            }}
            transition={{ duration: 0.3 }}
          >
            <span>View Details</span>
            <motion.div
              animate={{
                x: isHovered ? 4 : 0,
              }}
              transition={{ duration: 0.3 }}
            >
              <ArrowRight size={16} />
            </motion.div>
          </motion.button>
        </div>
      </div>

      {/* Hover overlay effect */}
      <motion.div
        className="absolute inset-0 bg-white/10 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{
          opacity: isHovered ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        style={{
          pointerEvents: 'none',
        }}
      />

      {/* Selection indicator */}
      {isSelected && (
        <motion.div
          className="absolute top-4 right-4 w-6 h-6 bg-accent rounded-full flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <svg
            className="w-4 h-4 text-accent-foreground"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </motion.div>
      )}
    </motion.div>
  );
}
