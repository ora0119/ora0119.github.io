import React, { useState, useEffect } from 'react';
import Button from './Button';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-ora-cream/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <a href="#" onClick={() => window.scrollTo(0,0)} className="text-3xl font-serif font-bold text-ora-orange tracking-tight">
            Ora
          </a>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <button onClick={() => scrollToSection('how-it-works')} className="text-ora-dark hover:text-ora-orange transition-colors">How It Works</button>
          <button onClick={() => scrollToSection('problem')} className="text-ora-dark hover:text-ora-orange transition-colors">The Problem</button>
          <button onClick={() => scrollToSection('connection')} className="text-ora-dark hover:text-ora-orange transition-colors">For Families</button>
          <button onClick={() => scrollToSection('faq')} className="text-ora-dark hover:text-ora-orange transition-colors">FAQ</button>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Button onClick={() => scrollToSection('waitlist')}>Join the Waitlist</Button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-ora-dark">
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-ora-cream border-t border-ora-beige shadow-lg p-6 flex flex-col space-y-4">
          <button onClick={() => scrollToSection('how-it-works')} className="text-left text-lg font-medium text-ora-dark py-2">How It Works</button>
          <button onClick={() => scrollToSection('problem')} className="text-left text-lg font-medium text-ora-dark py-2">The Problem</button>
          <button onClick={() => scrollToSection('connection')} className="text-left text-lg font-medium text-ora-dark py-2">For Families</button>
          <Button onClick={() => scrollToSection('waitlist')} className="w-full">Join the Waitlist</Button>
        </div>
      )}
    </nav>
  );
};

export default Header;