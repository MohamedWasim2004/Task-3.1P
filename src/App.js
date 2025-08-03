import './App.css';
import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturedArticles from './components/FeaturedArticles';
import Tutorials from './components/Tutorials';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Header />
      <HeroSection />
      <FeaturedArticles />
      <Tutorials />
      <Footer />
    </div>
  );
}

export default App;
