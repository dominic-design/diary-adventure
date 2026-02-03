
import React from 'react';

const testimonials = [
  {
    name: "John Smith",
    company: "Tech Solutions Inc.",
    quote: "Domax transformed our online presence completely. Our website traffic has increased by 200% and conversion rates have doubled since working with them.",
    avatar: "https://picsum.photos/id/64/100/100"
  },
  {
    name: "Sarah Johnson",
    company: "Creative Agency",
    quote: "The team at Domax understood our brand vision perfectly. The website they designed has received numerous compliments and has helped us attract high-value clients.",
    avatar: "https://picsum.photos/id/65/100/100"
  },
  {
    name: "Michael Brown",
    company: "E-Commerce Startup",
    quote: "Their SEO expertise is unmatched. We're now ranking on the first page for all our target keywords, and our online sales have increased significantly.",
    avatar: "https://picsum.photos/id/66/100/100"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">What Our Clients Say</h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Don't just take our word for it - hear from some of our satisfied clients about their experience working with Domax Web Solutions.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-white text-foreground p-6 rounded-lg shadow-lg animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>
              <p className="mb-6 italic">"{testimonial.quote}"</p>
              <div className="flex items-center">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
