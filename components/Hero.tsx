import React from 'react';
import Button from './Button';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-ora-cream">
      
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-ora-beige/30 rounded-l-[100px] -z-10 transform translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-ora-orange/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Content */}
        <div className="space-y-8 lg:pr-12">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-ora-dark leading-[1.1]">
            Your Stories, <br />
            <span className="text-ora-orange">Eternally Cherished.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-lg">
            Ora is the gentle AI companion that listens to life's stories, easing loneliness for seniors and preserving precious memories for generations to come.
          </p>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
            <Button onClick={() => document.getElementById('waitlist')?.scrollIntoView({behavior: 'smooth'})} className="text-lg px-8 py-4">
              Begin the Journey
            </Button>
            <span className="text-sm font-medium text-ora-orange/80 italic">
              Be among the first to experience Ora. <br className="hidden sm:block"/> Join our exclusive waitlist.
            </span>
          </div>
        </div>

        {/* Imagery */}
        <div className="relative">
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-square transform rotate-1 transition-transform hover:rotate-0 duration-700">
            {/* Placeholder for: A warm, smiling elderly person of Asian descent interacting gently with a simple, soft-glowing device. */}
            <img 
              src="https://picsum.photos/seed/ora_elderly/800/800" 
              alt="Elderly person smiling gently" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ora-orange/20 to-transparent mix-blend-overlay"></div>
          </div>
          
          {/* Floating decorative element */}
          <div className="absolute -bottom-6 -left-6 bg-ora-cream p-6 rounded-2xl shadow-xl max-w-xs hidden md:block">
            <p className="font-serif italic text-ora-dark text-lg">"It feels like talking to an old friend."</p>
            <div className="flex items-center mt-3 gap-2">
              <div className="w-8 h-8 rounded-full bg-ora-orange/20 overflow-hidden">
                <img src="https://picsum.photos/seed/avatar1/100/100" className="w-full h-full object-cover" />
              </div>
              <span className="text-sm font-semibold text-gray-500">Mei, 78</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;