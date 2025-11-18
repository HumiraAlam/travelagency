import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Plane } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-md">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <Plane className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-slate-800">Flylagom</span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('destinations')}
              className="text-slate-700 hover:text-blue-600 transition-colors font-medium"
            >
              Destinations
            </button>
            <button
              onClick={() => scrollToSection('packages')}
              className="text-slate-700 hover:text-blue-600 transition-colors font-medium"
            >
              Packages
            </button>
            <button
              onClick={() => scrollToSection('booking')}
              className="text-slate-700 hover:text-blue-600 transition-colors font-medium"
            >
              Book Now
            </button>
            <Button
              onClick={() => scrollToSection('booking')}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-slate-700"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-4 pb-4 space-y-4"
          >
            <button
              onClick={() => scrollToSection('destinations')}
              className="block w-full text-left text-slate-700 hover:text-blue-600 transition-colors font-medium"
            >
              Destinations
            </button>
            <button
              onClick={() => scrollToSection('packages')}
              className="block w-full text-left text-slate-700 hover:text-blue-600 transition-colors font-medium"
            >
              Packages
            </button>
            <button
              onClick={() => scrollToSection('booking')}
              className="block w-full text-left text-slate-700 hover:text-blue-600 transition-colors font-medium"
            >
              Book Now
            </button>
          </motion.div>
        )}
      </nav>
    </header>
  );
};

export default Header;