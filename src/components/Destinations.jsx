import React from 'react';
import { motion } from 'framer-motion';
import DestinationCard from '@/components/DestinationCard';

const Destinations = () => {
  const destinations = [
    {
      id: 1,
      name: 'Bali, Indonesia',
      description: 'Tropical paradise with stunning beaches and rich culture',
      image: 'Beautiful Bali beach with traditional temples and lush greenery',
      tours: 24,
      rating: 4.9
    },
    {
      id: 2,
      name: 'Paris, France',
      description: 'The city of love, art, and timeless elegance',
      image: 'Eiffel Tower in Paris with romantic sunset sky',
      tours: 32,
      rating: 4.8
    },
    {
      id: 3,
      name: 'Tokyo, Japan',
      description: 'Modern metropolis blending tradition and innovation',
      image: 'Tokyo cityscape with Mount Fuji and cherry blossoms',
      tours: 28,
      rating: 4.9
    },
    {
      id: 4,
      name: 'Santorini, Greece',
      description: 'Iconic white buildings overlooking the Aegean Sea',
      image: 'Santorini white buildings with blue domes overlooking the sea',
      tours: 18,
      rating: 4.9
    },
    {
      id: 5,
      name: 'Dubai, UAE',
      description: 'Luxury destination with futuristic architecture',
      image: 'Dubai skyline with Burj Khalifa and modern architecture',
      tours: 26,
      rating: 4.7
    },
    {
      id: 6,
      name: 'Maldives',
      description: 'Crystal clear waters and overwater bungalows',
      image: 'Maldives overwater bungalows with crystal clear turquoise water',
      tours: 15,
      rating: 5.0
    }
  ];

  return (
    <section id="destinations" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Popular Destinations
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Explore our handpicked destinations around the world, each offering unique experiences and unforgettable memories
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;