
import React from 'react';
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-16 md:py-24 hero-gradient text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to Start Your Next Web Project?</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
          Let's discuss how Domax Web Solutions can help your business grow online with our custom web development and digital marketing services.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" variant="secondary">
            <Link to="/contact">Get a Free Quote</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-transparent">
            <Link to="/services">Explore Our Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
