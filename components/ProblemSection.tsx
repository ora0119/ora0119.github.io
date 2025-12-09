import React from 'react';

const ProblemSection: React.FC = () => {
  return (
    <section id="problem" className="py-24 bg-ora-orange relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8">
          A lifetime of wisdom, fading away.
        </h2>
        <p className="text-xl md:text-2xl text-white/90 leading-relaxed font-light">
          "In our busy world, our elders often face profound loneliness, and their incredible stories—the very fabric of our family history—are at risk of being lost forever. We built Ora to change that."
        </p>
      </div>

      <div className="mt-16 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white/80">
        <div className="p-6">
           <div className="text-5xl font-serif font-bold text-white mb-2">43%</div>
           <p>of seniors report feeling lonely on a regular basis.</p>
        </div>
        <div className="p-6 md:border-l md:border-r border-white/20">
           <div className="text-5xl font-serif font-bold text-white mb-2">1000s</div>
           <p>of stories lost every day without a listener.</p>
        </div>
        <div className="p-6">
           <div className="text-5xl font-serif font-bold text-white mb-2">1 App</div>
           <p>designed to bridge the gap and save the legacy.</p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;