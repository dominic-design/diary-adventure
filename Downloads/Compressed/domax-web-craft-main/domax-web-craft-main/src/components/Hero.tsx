
import React from 'react';
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ContactButtons from './ContactButtons';

const Hero = () => {
  return (
    <section className="hero-gradient text-white py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Transform Your Digital Presence with Domax
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white/90 max-w-md">
              Custom websites, SEO optimization, and digital marketing solutions that drive results for your business.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="animation-delay-200">
                <Link to="/contact">Get a Free Quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent animation-delay-300">
                <Link to="/portfolio">View Our Work</Link>
              </Button>
            </div>
          </div>
          <div className="hidden lg:block animation-delay-400 animate-fade-in">
            <img 
              src="https://picsum.photos/800/600" 
              alt="Web design illustration" 
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-center text-2xl font-bold mb-8 animation-delay-400 animate-fade-in">
            Connect With Us Today
          </h2>
          <div className="flex justify-center animation-delay-500 animate-fade-in">
            <ContactButtons variant="secondary" size="lg" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
