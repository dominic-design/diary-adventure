
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const categories = ["All", "Web Development", "E-Commerce", "Branding", "SEO"];

const projects = [
  {
    id: 1,
    title: "Modern E-Commerce Platform",
    category: "E-Commerce",
    image: "https://picsum.photos/id/22/800/600",
    description: "A fully responsive e-commerce platform with custom product catalog, secure checkout, and inventory management system."
  },
  {
    id: 2,
    title: "Corporate Website Redesign",
    category: "Web Development",
    image: "https://picsum.photos/id/24/800/600",
    description: "Complete redesign of corporate website with focus on improved user experience, faster loading times, and mobile responsiveness."
  },
  {
    id: 3,
    title: "SEO Campaign for Travel Agency",
    category: "SEO",
    image: "https://picsum.photos/id/26/800/600",
    description: "Comprehensive SEO strategy that increased organic traffic by 150% and improved keyword rankings for main search terms."
  },
  {
    id: 4,
    title: "Boutique Brand Identity",
    category: "Branding",
    image: "https://picsum.photos/id/28/800/600",
    description: "Complete brand identity design including logo, color palette, typography, and marketing materials for a luxury boutique."
  },
  {
    id: 5,
    title: "Restaurant Online Ordering System",
    category: "E-Commerce",
    image: "https://picsum.photos/id/40/800/600",
    description: "Custom online ordering system with real-time order tracking, menu management, and integration with POS system."
  },
  {
    id: 6,
    title: "Health & Wellness Blog",
    category: "Web Development",
    image: "https://picsum.photos/id/42/800/600",
    description: "Content-focused blog design with category organization, search functionality, and newsletter integration."
  }
];

const Portfolio = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">Our Portfolio</h1>
            <p className="text-xl max-w-2xl mx-auto">
              Check out some of our recent work delivering amazing results for our clients.
            </p>
          </div>
        </section>

        {/* Portfolio Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="All" className="mb-12">
              <TabsList className="grid grid-cols-2 md:grid-cols-5 w-full max-w-2xl mx-auto">
                {categories.map((category) => (
                  <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                ))}
              </TabsList>
              
              {categories.map((category) => (
                <TabsContent key={category} value={category}>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                    {projects
                      .filter(project => category === "All" || project.category === category)
                      .map((project) => (
                        <div key={project.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                          <img 
                            src={project.image} 
                            alt={project.title} 
                            className="w-full h-64 object-cover"
                          />
                          <div className="p-6">
                            <span className="inline-block bg-primary/10 text-primary text-sm font-semibold px-3 py-1 rounded-full mb-3">
                              {project.category}
                            </span>
                            <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                            <p className="text-muted-foreground mb-4">{project.description}</p>
                            <Button variant="outline" size="sm">View Details</Button>
                          </div>
                        </div>
                      ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>
        
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Portfolio;
