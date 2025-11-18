import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const DestinationCard = ({ destination, index }) => {
  const { toast } = useToast();

  const handleExplore = () => {
    toast({
      title: "🚧 Feature Coming Soon!",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      <div className="relative overflow-hidden h-64">
        <img 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
          alt={destination.name}
         src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="font-semibold text-slate-800">{destination.rating}</span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-2 text-blue-600 mb-2">
          <MapPin className="w-4 h-4" />
          <span className="text-sm font-medium">{destination.name}</span>
        </div>
        
        <p className="text-slate-600 mb-4 line-clamp-2">
          {destination.description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-slate-500">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">{destination.tours} tours available</span>
          </div>
        </div>

        <Button
          onClick={handleExplore}
          className="w-full bg-blue-600 hover:bg-blue-700 transition-colors"
        >
          Explore Destination
        </Button>
      </div>
    </motion.div>
  );
};

export default DestinationCard;