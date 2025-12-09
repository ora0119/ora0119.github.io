import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import HowItWorks from './components/HowItWorks';
import WaitlistSection from './components/WaitlistSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-ora-dark bg-ora-cream selection:bg-ora-orange selection:text-white">
      <Header />
      <main className="flex-grow">
        <Hero />
        <ProblemSection />
        <HowItWorks />
        <WaitlistSection />
        {/* Placeholder for future sections like FAQ mentioned in nav but not detailed in prompt structure */}
        <div id="connection" className="h-1"></div> 
        <div id="faq" className="h-1"></div>
      </main>
      <Footer />
    </div>
  );
}

export default App;