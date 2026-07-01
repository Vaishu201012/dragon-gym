import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Facility from './components/Facility';
import Schedule from './components/Schedule';
import BMICalculator from './components/BMICalculator';
import Testimonials from './components/Review';
import TrainerDetail from './components/TrainerDetail';
import Gallery from './components/Gallery';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { FaC } from 'react-icons/fa6';
import Review from './components/Review';
import Join from './components/Join';
import Coaches from './components/Coaches';




function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeTrainer, setActiveTrainer] = useState(null);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleHomeRedirect = () => {
    setActiveTrainer(null);
  };

  return (
    <div className="bg-brand-black min-h-screen text-white relative">
      {/* Sticky Navbar */}
      <Navbar onHomeRedirect={handleHomeRedirect} />

      {/* Conditionally Render Main Landing Page or Trainer Detail View */}
      {activeTrainer ? (
        <TrainerDetail
          trainer={activeTrainer}
          onBack={() => setActiveTrainer(null)}
        />
      ) : (
        <>
          {/* Hero Section */}
          <Hero />

          {/* About Us */}
          <About />

          {/* Facility */}
        <Facility/>

           <BMICalculator />

          {/* Schedule */}
          <Schedule />



          {/* Testimonials */}
          <Review/>

        {/* Join Section */}
         <Join/>

          {/* Trainers Grid */}
          <Coaches onSelectTrainer={(tr) => setActiveTrainer(tr)} />

            
          {/* Blog News */}
          <Blog />

          {/* Gallery Showcase */}
          <Gallery />


          {/* Contact & Subscribe Forms */}
          <Contact />
        </>
      )}

      {/* Shared Footer */}
      <Footer />

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-40 bg-brand-red hover:bg-red-700 text-white p-3 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 cursor-pointer ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="Back to top"
      >
        <ArrowUp className="w-6 h-6" />
      </button>
    </div>
  );
}

export default App;