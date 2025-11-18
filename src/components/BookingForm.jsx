import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { Send, Calendar, Users, Mail, Phone, User } from 'lucide-react';

const BookingForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    destination: '',
    travelDate: '',
    travelers: '1',
    packageType: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Store booking in localStorage
    const bookings = JSON.parse(localStorage.getItem('travelBookings') || '[]');
    const newBooking = {
      id: Date.now(),
      ...formData,
      submittedAt: new Date().toISOString()
    };
    bookings.push(newBooking);
    localStorage.setItem('travelBookings', JSON.stringify(bookings));

    toast({
      title: "Booking Request Submitted! ✈️",
      description: "Thank you! We've received your booking inquiry and will contact you within 24 hours.",
    });

    // Reset form
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      destination: '',
      travelDate: '',
      travelers: '1',
      packageType: '',
      message: ''
    });
  };

  return (
    <section id="booking" className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Book Your Dream Vacation with Flylagom
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Fill out the form below and our travel experts will get back to you with a personalized itinerary
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                className="w-full h-full object-cover" 
                alt="Happy travelers exploring beautiful destinations"
               src="https://images.unsplash.com/photo-1690135477365-2f5b419d7f51" />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent flex items-end p-8">
                <div className="text-white">
                  <h3 className="text-3xl font-bold mb-2">Start Your Journey Today with Flylagom</h3>
                  <p className="text-white/90">Join thousands of satisfied travelers who trusted us with their adventures</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="fullName" className="flex items-center gap-2 text-slate-700">
                  <User className="w-4 h-4" />
                  Full Name *
                </Label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2 text-slate-700">
                    <Mail className="w-4 h-4" />
                    Email *
                  </Label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2 text-slate-700">
                    <Phone className="w-4 h-4" />
                    Phone *
                  </Label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="destination" className="text-slate-700">
                  Preferred Destination *
                </Label>
                <select
                  id="destination"
                  name="destination"
                  required
                  value={formData.destination}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  <option value="">Select a destination</option>
                  <option value="bali">Bali, Indonesia</option>
                  <option value="paris">Paris, France</option>
                  <option value="tokyo">Tokyo, Japan</option>
                  <option value="santorini">Santorini, Greece</option>
                  <option value="dubai">Dubai, UAE</option>
                  <option value="maldives">Maldives</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="travelDate" className="flex items-center gap-2 text-slate-700">
                    <Calendar className="w-4 h-4" />
                    Travel Date *
                  </Label>
                  <input
                    id="travelDate"
                    name="travelDate"
                    type="date"
                    required
                    value={formData.travelDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="travelers" className="flex items-center gap-2 text-slate-700">
                    <Users className="w-4 h-4" />
                    Number of Travelers *
                  </Label>
                  <select
                    id="travelers"
                    name="travelers"
                    required
                    value={formData.travelers}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 People</option>
                    <option value="3">3 People</option>
                    <option value="4">4 People</option>
                    <option value="5+">5+ People</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="packageType" className="text-slate-700">
                  Package Type
                </Label>
                <select
                  id="packageType"
                  name="packageType"
                  value={formData.packageType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  <option value="">Select a package (optional)</option>
                  <option value="tropical">Tropical Paradise Escape</option>
                  <option value="european">European Grand Tour</option>
                  <option value="asian">Asian Adventure</option>
                  <option value="safari">Safari & Beach Combo</option>
                  <option value="cruise">Mediterranean Cruise</option>
                  <option value="southamerican">South American Explorer</option>
                  <option value="custom">Custom Package</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-slate-700">
                  Additional Information
                </Label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                  placeholder="Tell us about your travel preferences, special requirements, or any questions..."
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6 transition-all"
              >
                <Send className="w-5 h-5 mr-2" />
                Submit Booking Request
              </Button>

              <p className="text-sm text-slate-500 text-center">
                By submitting this form, you agree to our terms and conditions
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;