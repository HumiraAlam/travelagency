import React from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Star, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PackageCard = ({ package: pkg, index }) => {
  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200"
    >
      <div className="relative overflow-hidden h-56">
        <img 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
          alt={pkg.name}
         src="https://images.unsplash.com/photo-1702567855965-176e97304a4b" />
        <div className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
          ${pkg.price}
        </div>
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="font-semibold text-slate-800">{pkg.rating}</span>
          <span className="text-slate-600 text-sm">({pkg.reviews})</span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
          {pkg.name}
        </h3>
        
        <div className="flex items-center gap-2 text-slate-600 mb-2">
          <MapPin className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-medium">{pkg.destination}</span>
        </div>

        <div className="flex items-center gap-2 text-slate-600 mb-4">
          <Clock className="w-4 h-4 text-blue-600" />
          <span className="text-sm">{pkg.duration}</span>
        </div>

        <div className="space-y-2 mb-6">
          {pkg.features.map((feature, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-slate-600">{feature}</span>
            </div>
          ))}
        </div>

        <Button
          onClick={scrollToBooking}
          className="w-full bg-blue-600 hover:bg-blue-700 transition-colors"
        >
          Book This Package
        </Button>
      </div>
    </motion.div>
  );
};

export default PackageCard;