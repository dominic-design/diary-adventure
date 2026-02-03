
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CTASection from '@/components/CTASection';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const servicesData = [
  {
    id: "web-design",
    title: "Website Design & Development",
    description: "Our custom web design services focus on creating stunning, functional websites that reflect your brand identity and engage your target audience.",
    features: [
      "Responsive design for all devices",
      "User-friendly navigation and interface",
      "SEO-friendly structure",
      "Fast loading speeds",
      "Integration with social media platforms",
      "Content management systems"
    ],
    icon: "🎨",
    image: "https://picsum.photos/id/21/800/600"
  },
  {
    id: "ecommerce",
    title: "E-Commerce Solutions",
    description: "Transform your business with our comprehensive e-commerce solutions designed to create seamless online shopping experiences.",
    features: [
      "Custom online store design",
      "Secure payment gateway integration",
      "Inventory management system",
      "Product catalog management",
      "Customer account management",
      "Order tracking and history"
    ],
    icon: "🛒",
    image: "https://picsum.photos/id/25/800/600"
  },
  {
    id: "seo",
    title: "SEO Optimization",
    description: "Improve your search engine rankings with our comprehensive SEO strategies tailored to your business goals and target audience.",
    features: [
      "Keyword research and analysis",
      "On-page SEO optimization",
      "Technical SEO improvements",
      "Content strategy development",
      "Local SEO for businesses",
      "Regular performance reports"
    ],
    icon: "📈",
    image: "https://picsum.photos/id/23/800/600"
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description: "Boost your online presence and reach your target audience with our strategic digital marketing services.",
    features: [
      "Social media marketing",
      "Email marketing campaigns",
      "Pay-per-click advertising",
      "Content marketing",
      "Analytics and reporting",
      "Conversion rate optimization"
    ],
    icon: "📱",
    image: "https://picsum.photos/id/27/800/600"
  },
  {
    id: "branding",
    title: "Branding Solutions",
    description: "Establish a strong brand identity with our comprehensive branding services designed to make your business stand out.",
    features: [
      "Logo design and development",
      "Brand guidelines creation",
      "Visual identity development",
      "Brand messaging strategy",
      "Brand positioning",
      "Marketing collateral design"
    ],
    icon: "✨",
    image: "https://picsum.photos/id/29/800/600"
  },
  {
    id: "maintenance",
    title: "Website Maintenance",
    description: "Keep your website running smoothly and securely with our comprehensive maintenance services.",
    features: [
      "Regular software updates",
      "Security monitoring",
      "Performance optimization",
      "Content updates",
      "Backup and recovery",
      "Technical support"
    ],
    icon: "🔧",
    image: "https://picsum.photos/id/24/800/600"
  }
];

const Services = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">Our Services</h1>
            <p className="text-xl max-w-2xl mx-auto">
              Comprehensive web development and digital marketing solutions to help your business thrive online.
            </p>
          </div>
        </section>

        {/* Services List */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 gap-24">
              {servicesData.map((service, index) => (
                <div key={service.id} id={service.id} className="scroll-mt-24">
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                    <div className="animate-fade-in">
                      <div className="text-4xl mb-4">{service.icon}</div>
                      <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
                      <p className="text-lg text-muted-foreground mb-6">{service.description}</p>
                      
                      <h3 className="text-xl font-semibold mb-4">What We Offer:</h3>
                      <ul className="space-y-2 mb-8">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-primary mr-2">✓</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <Button asChild>
                        <Link to="/contact">Get a Quote</Link>
                      </Button>
                    </div>
                    
                    <div className="animate-fade-in animation-delay-200">
                      <img 
                        src={service.image} 
                        alt={service.title} 
                        className="rounded-lg shadow-xl w-full h-auto"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Services;
