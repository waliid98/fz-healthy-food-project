import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import About from '../components/About';
import Gallery from '../components/Gallery';
import Collabs from '../components/Collabs';

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    // Handling scroll to hash when navigating from another page to home
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        // Use requestAnimationFrame for smoother and immediate scroll after render
        requestAnimationFrame(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <>
      <Hero />
      <About />
      <Gallery />
      <Collabs />
    </>
  );
}