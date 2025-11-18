import React from 'react';
import { Helmet } from 'react-helmet';
import Header from './components/Header';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import TravelPackages from './components/TravelPackages';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import { Toaster } from './components/ui/toaster';


function App() {
  return (
    <>
      <Helmet>
        <title>Flylagom Travel Agency - Discover Your Next Adventure</title>
        <meta name="description" content="Explore amazing travel packages and destinations worldwide. Book your dream vacation with Flylagom Travel Agency - your trusted partner for unforgettable journeys." />
      </Helmet>
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
        <Header/>
        <Hero />
        <Destinations />
        <TravelPackages />
        <BookingForm />
        <Footer />
        <Toaster />
      </div>
    </>
  );
}

export default App;