
import React from 'react';
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Website Design",
    description: "Custom, responsive websites that look great on all devices and strengthen your brand identity.",
    icon: "🎨",
  },
  {
    title: "E-Commerce",
    description: "Complete online store solutions with secure payment gateways, inventory management, and customer features.",
    icon: "🛒",
  },
  {
    title: "SEO Optimization",
    description: "Boost your search rankings with targeted keywords, technical SEO, and content optimization strategies.",
    icon: "📈",
  },
  {
    title: "Digital Marketing",
    description: "Comprehensive marketing campaigns across social media, email, and paid advertising channels.",
    icon: "📱",
  },
  {
    title: "Branding Solutions",
    description: "Logo design, brand guidelines, and visual identity creation to establish a memorable brand.",
    icon: "✨",
  },
  {
    title: "Website Maintenance",
    description: "Regular updates, security patches, and performance optimization to keep your site running smoothly.",
    icon: "🔧",
  }
];

const ServicesSection = () => {
  return (
    <section className="py-16 md:py-24 bg-accent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive web solutions to help your business thrive online and reach your target audience effectively.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <div key={index} className="service-card animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="text-3xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-muted-foreground mb-4">{service.description}</p>
              <Button asChild variant="outline" size="sm">
                <Link to="/services">Learn More</Link>
              </Button>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <Button asChild size="lg">
            <Link to="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
