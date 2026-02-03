
import React from 'react';
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    image: "https://picsum.photos/id/22/600/400"
  },
  {
    title: "Corporate Website",
    category: "Web Design",
    image: "https://picsum.photos/id/24/600/400"
  },
  {
    title: "Travel Blog",
    category: "Content Marketing",
    image: "https://picsum.photos/id/26/600/400"
  },
  {
    title: "Mobile App UI",
    category: "UI/UX Design",
    image: "https://picsum.photos/id/28/600/400"
  }
];

const PortfolioSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Recent Work</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Check out some of our latest projects delivering outstanding results for our clients.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {projects.map((project, index) => (
            <div key={index} className="portfolio-item animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-64 object-cover"
              />
              <div className="portfolio-overlay p-4 text-white">
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <p className="mb-4">{project.category}</p>
                <Button asChild size="sm" variant="secondary">
                  <Link to="/portfolio">View Project</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <Button asChild size="lg">
            <Link to="/portfolio">View All Projects</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
