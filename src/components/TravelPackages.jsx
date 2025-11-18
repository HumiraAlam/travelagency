import React from 'react';
import { motion } from 'framer-motion';
import PackageCard from '@/components/PackageCard';

const TravelPackages = () => {
  const packages = [
    {
      id: 1,
      name: 'Tropical Paradise Escape',
      destination: 'Bali & Maldives',
      duration: '10 Days / 9 Nights',
      price: 2499,
      image: 'Luxury tropical resort with infinity pool overlooking ocean',
      features: [
        'Luxury beachfront accommodation',
        'Daily breakfast & dinner',
        'Island hopping tours',
        'Spa treatments included',
        'Airport transfers'
      ],
      rating: 4.9,
      reviews: 342
    },
    {
      id: 2,
      name: 'European Grand Tour',
      destination: 'Paris, Rome & Barcelona',
      duration: '14 Days / 13 Nights',
      price: 3299,
      image: 'European landmarks including Eiffel Tower and Colosseum',
      features: [
        '4-star hotel accommodation',
        'Guided city tours',
        'Museum passes included',
        'High-speed train tickets',
        'Daily breakfast'
      ],
      rating: 4.8,
      reviews: 428
    },
    {
      id: 3,
      name: 'Asian Adventure',
      destination: 'Tokyo, Bangkok & Singapore',
      duration: '12 Days / 11 Nights',
      price: 2899,
      image: 'Modern Asian cities with temples and skyscrapers',
      features: [
        'Boutique hotel stays',
        'Cultural experiences',
        'Street food tours',
        'Shopping district access',
        'Local guide services'
      ],
      rating: 4.9,
      reviews: 389
    },
    {
      id: 4,
      name: 'Safari & Beach Combo',
      destination: 'Kenya & Zanzibar',
      duration: '11 Days / 10 Nights',
      price: 3599,
      image: 'African safari wildlife with beach resort',
      features: [
        'Safari game drives',
        'Luxury tented camps',
        'Beach resort stay',
        'All meals included',
        'Wildlife photography tours'
      ],
      rating: 5.0,
      reviews: 267
    },
    {
      id: 5,
      name: 'Mediterranean Cruise',
      destination: 'Greece & Croatia',
      duration: '8 Days / 7 Nights',
      price: 2199,
      image: 'Luxury cruise ship sailing through Greek islands',
      features: [
        'Premium cruise cabin',
        'All-inclusive dining',
        'Shore excursions',
        'Onboard entertainment',
        'Port taxes included'
      ],
      rating: 4.7,
      reviews: 512
    },
    {
      id: 6,
      name: 'South American Explorer',
      destination: 'Peru & Argentina',
      duration: '13 Days / 12 Nights',
      price: 3199,
      image: 'Machu Picchu ancient ruins with mountain landscape',
      features: [
        'Machu Picchu tour',
        'Wine tasting experiences',
        'Tango show in Buenos Aires',
        'Amazon rainforest visit',
        'Expert local guides'
      ],
      rating: 4.9,
      reviews: 298
    }
  ];

  return (
    <section id="packages" className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Featured Travel Packages
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Carefully crafted packages designed to give you the best travel experience at incredible value
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <PackageCard
              key={pkg.id}
              package={pkg}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TravelPackages;