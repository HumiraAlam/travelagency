import React from 'react';
import { Plane, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Footer = () => {
  const { toast } = useToast();

  const handleSocialClick = () => {
    toast({
      title: "🚧 Feature Coming Soon!",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Plane className="w-8 h-8 text-blue-400" />
              <span className="text-2xl font-bold">Flylagom</span>
            </div>
            <p className="text-slate-400 mb-4">
              Your trusted partner for unforgettable travel experiences around the world.
            </p>
            <div className="flex gap-4">
              <button
                onClick={handleSocialClick}
                className="bg-slate-800 p-2 rounded-full hover:bg-blue-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </button>
              <button
                onClick={handleSocialClick}
                className="bg-slate-800 p-2 rounded-full hover:bg-blue-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </button>
              <button
                onClick={handleSocialClick}
                className="bg-slate-800 p-2 rounded-full hover:bg-blue-600 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Quick Links</span>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' })}
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  Destinations
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('packages').scrollIntoView({ behavior: 'smooth' })}
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  Travel Packages
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })}
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  Book Now
                </button>
              </li>
              <li>
                <button
                  onClick={handleSocialClick}
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  About Us
                </button>
              </li>
            </ul>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Services</span>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={handleSocialClick}
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  Custom Tours
                </button>
              </li>
              <li>
                <button
                  onClick={handleSocialClick}
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  Group Travel
                </button>
              </li>
              <li>
                <button
                  onClick={handleSocialClick}
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  Honeymoon Packages
                </button>
              </li>
              <li>
                <button
                  onClick={handleSocialClick}
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  Corporate Travel
                </button>
              </li>
            </ul>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Contact Us</span>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-slate-400">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-blue-400" />
                <span>123 Travel Street, Adventure City, AC 12345</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <Phone className="w-5 h-5 flex-shrink-0 text-blue-400" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <Mail className="w-5 h-5 flex-shrink-0 text-blue-400" />
                <span>info@flylagom.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © 2025 Flylagom Travel Agency. All rights reserved.
            </p>
            <div className="flex gap-6">
              <button
                onClick={handleSocialClick}
                className="text-slate-400 hover:text-blue-400 transition-colors text-sm"
              >
                Privacy Policy
              </button>
              <button
                onClick={handleSocialClick}
                className="text-slate-400 hover:text-blue-400 transition-colors text-sm"
              >
                Terms of Service
              </button>
              <button
                onClick={handleSocialClick}
                className="text-slate-400 hover:text-blue-400 transition-colors text-sm"
              >
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;