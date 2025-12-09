import React, { useState } from 'react';
import Button from './Button';
import { ArrowRight, CheckCircle } from 'lucide-react';

const WaitlistSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setEmail('');
    }, 1500);
  };

  return (
    <section id="waitlist" className="py-24 bg-ora-cream relative">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-ora-orange/10 border border-ora-beige text-center">
          
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-ora-dark mb-4">
            Preserve a Lifetime of Love and Wisdom.
          </h2>
          <p className="text-lg md:text-xl text-gray-500 mb-10">
            Join the waitlist for early access and a special founding member offer.
          </p>

          {submitted ? (
            <div className="bg-green-50 p-8 rounded-2xl border border-green-100 flex flex-col items-center animate-fade-in">
              <CheckCircle className="w-12 h-12 text-green-500 mb-4" />
              <h3 className="text-2xl font-serif font-bold text-green-800 mb-2">Welcome to the Family</h3>
              <p className="text-green-700">You've been added to our exclusive priority list. We'll be in touch soon.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm text-green-600 font-medium underline hover:text-green-800"
              >
                Register another email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-full text-lg focus:outline-none focus:ring-2 focus:ring-ora-orange focus:border-transparent transition-all placeholder:text-gray-400"
                  required
                />
              </div>
              <Button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 text-lg py-4">
                {loading ? 'Joining...' : (
                  <>
                    Join the Waitlist <ArrowRight size={20} />
                  </>
                )}
              </Button>
            </form>
          )}

          <p className="mt-6 text-sm text-gray-400">
            We respect your privacy. Your data is always safe with us.
          </p>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-ora-beige to-transparent -z-10"></div>
    </section>
  );
};

export default WaitlistSection;