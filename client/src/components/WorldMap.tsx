import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { MapView } from './Map';
import type { Internship } from '@shared/types';

interface WorldMapProps {
  internships: Internship[];
  onSelectInternship: (internship: Internship) => void;
  selectedId?: number;
}

export default function WorldMap({ internships, onSelectInternship, selectedId }: WorldMapProps) {
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [markers, setMarkers] = useState<google.maps.Marker[]>([]);
  const mapRef = useRef<HTMLDivElement>(null);

  const handleMapReady = (googleMap: google.maps.Map) => {
    setMap(googleMap);

    // Create markers for each internship
    const newMarkers = internships.map((internship) => {
      const marker = new google.maps.Marker({
        position: {
          lat: parseFloat(internship.latitude.toString()),
          lng: parseFloat(internship.longitude.toString()),
        },
        map: googleMap,
        title: internship.company,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 12,
          fillColor: internship.themeColor || '#D4A574',
          fillOpacity: 0.8,
          strokeColor: '#FFFFFF',
          strokeWeight: 2,
        },
      });

      marker.addListener('click', () => {
        onSelectInternship(internship);
      });

      return marker;
    });

    setMarkers(newMarkers);

    // Fit bounds to all markers
    if (newMarkers.length > 0) {
      const bounds = new google.maps.LatLngBounds();
      newMarkers.forEach((marker) => {
        bounds.extend(marker.getPosition()!);
      });
      googleMap.fitBounds(bounds);
      googleMap.setZoom(Math.max(googleMap.getZoom() || 2, 2) - 1);
    }
  };

  // Update selected marker styling
  useEffect(() => {
    markers.forEach((marker, index) => {
      const internship = internships[index];
      if (internship.id === selectedId) {
        marker.setIcon({
          path: google.maps.SymbolPath.CIRCLE,
          scale: 16,
          fillColor: internship.themeColor || '#D4A574',
          fillOpacity: 1,
          strokeColor: '#FFFFFF',
          strokeWeight: 3,
        });
      } else {
        marker.setIcon({
          path: google.maps.SymbolPath.CIRCLE,
          scale: 12,
          fillColor: internship.themeColor || '#D4A574',
          fillOpacity: 0.8,
          strokeColor: '#FFFFFF',
          strokeWeight: 2,
        });
      }
    });
  }, [selectedId, markers, internships]);

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            My Internship Journey
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Explore the locations and companies where I've grown professionally
          </p>
        </motion.div>

        {/* Map Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 rounded-lg overflow-hidden shadow-lg"
        >
          <div ref={mapRef} className="w-full h-96 md:h-[500px]">
            <MapView
              initialCenter={{ lat: 20, lng: 0 }}
              initialZoom={2}
              onMapReady={handleMapReady}
              className="w-full h-full"
            />
          </div>
        </motion.div>

        {/* Internship Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {internships.map((internship, index) => (
            <motion.div
              key={internship.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              onClick={() => onSelectInternship(internship)}
              className={`p-6 rounded-lg cursor-pointer smooth-transition ${
                selectedId === internship.id
                  ? 'bg-accent text-accent-foreground shadow-lg scale-105'
                  : 'bg-background border border-border hover:border-accent hover:shadow-md'
              }`}
            >
              {/* Company Logo or Icon */}
              <div
                className="w-12 h-12 rounded-lg mb-4 flex items-center justify-center"
                style={{
                  backgroundColor: internship.themeColor || '#D4A574',
                  opacity: 0.2,
                }}
              >
                <MapPin size={24} />
              </div>

              {/* Company Info */}
              <h3 className="text-serif text-xl font-bold mb-2">{internship.company}</h3>
              <p className="text-sm mb-3 opacity-80">{internship.title}</p>
              <p className="text-xs opacity-60 mb-4">{internship.location}</p>

              {/* Date Range */}
              <div className="text-xs opacity-70">
                {new Date(internship.startDate).toLocaleDateString()} -{' '}
                {new Date(internship.endDate).toLocaleDateString()}
              </div>

              {/* Hover indicator */}
              <motion.div
                className="mt-4 h-1 bg-accent-foreground rounded-full"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
