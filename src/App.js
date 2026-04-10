import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CardSection from './components/CardSection';
import Footer from './components/Footer';
import './App.css';

// main app - putting all the componants together
// navbar > hero > cards > footer
function App() {
  return (
    <div className="App" id="app-root">
      <Navbar />
      <Hero />
      <CardSection />
      <Footer />
    </div>
  );
}

export default App;
