import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MapPin, Calendar, Users } from 'lucide-react';

const Hero = () => {
  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-24 pb-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover" 
          alt="Beautiful tropical beach destination with crystal clear water"
         src="https://images.unsplash.com/photo-1673253481596-6e659d1bf970" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-slate-900/60"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold text-white mb-6"
          >
            Discover Your Next Adventure with Flylagom
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-white/90 mb-8"
          >
            Explore breathtaking destinations and create unforgettable memories with our curated travel packages
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <Button
              onClick={scrollToBooking}
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-lg px-8"
            >
              Book Your Trip
            </Button>
            <Button
              onClick={() => document.getElementById('packages').scrollIntoView({ behavior: 'smooth' })}
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 text-lg px-8"
            >
              View Packages
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="flex items-center gap-3 text-white">
              <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold text-2xl">150+</div>
                <div className="text-sm text-white/80">Destinations</div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-white">
              <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold text-2xl">500+</div>
                <div className="text-sm text-white/80">Tours Yearly</div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-white">
              <div className="bg-white/20 backdrop-blur-sm p-3 rounded-lg">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold text-2xl">10K+</div>
                <div className="text-sm text-white/80">Happy Travelers</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;