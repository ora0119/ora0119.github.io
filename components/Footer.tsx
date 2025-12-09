import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-ora-dark text-white/80 py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <a href="#" className="text-3xl font-serif font-bold text-white mb-4 block">Ora</a>
          <p className="text-lg font-light text-white/60 mb-6">Bridging Generations.</p>
        </div>
        
        <div className="flex flex-col space-y-4">
          <h4 className="font-serif font-bold text-white">Company</h4>
          <a href="#" className="hover:text-ora-orange transition-colors">How It Works</a>
          <a href="#" className="hover:text-ora-orange transition-colors">Our Story</a>
          <a href="#" className="hover:text-ora-orange transition-colors">Careers</a>
        </div>

        <div className="flex flex-col space-y-4">
          <h4 className="font-serif font-bold text-white">Legal & Contact</h4>
          <a href="#" className="hover:text-ora-orange transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-ora-orange transition-colors">Terms of Service</a>
          <a href="mailto:hello@ora.com" className="hover:text-ora-orange transition-colors">hello@ora.com</a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center text-sm text-white/40">
        © {new Date().getFullYear()} Ora AI. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;