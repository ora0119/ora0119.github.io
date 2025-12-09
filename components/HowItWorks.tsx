import React from 'react';
import { MessageCircle, Heart, Users } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <MessageCircle className="w-8 h-8 text-ora-orange" />,
      title: "Conversation",
      text: "Through daily chats in Cantonese or Mandarin, our AI companion lovingly listens and learns."
    },
    {
      icon: <Heart className="w-8 h-8 text-ora-orange" />,
      title: "Creation",
      text: "Ora weaves conversations into a rich digital tapestry of stories and a unique Virtual Persona."
    },
    {
      icon: <Users className="w-8 h-8 text-ora-orange" />,
      title: "Connection",
      text: "Families receive a beautiful, private archive to explore, share, and connect with their legacy."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-ora-beige">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-ora-dark mb-4">How Ora Keeps Memories Alive</h2>
          <div className="w-24 h-1 bg-ora-orange mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-ora-orange/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
              
              <div className="w-16 h-16 bg-ora-orange/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-ora-orange/20 transition-colors">
                {step.icon}
              </div>
              
              <h3 className="text-2xl font-serif font-bold text-ora-dark mb-4">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;