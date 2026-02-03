
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MessageSquare } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Domax Web Solutions</h3>
            <p className="mb-4">Creating stunning, functional websites and digital marketing solutions to help your business thrive online.</p>
            <div className="flex space-x-4">
              {/* Social media icons would go here */}
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:underline">Home</Link></li>
              <li><Link to="/services" className="hover:underline">Services</Link></li>
              <li><Link to="/portfolio" className="hover:underline">Portfolio</Link></li>
              <li><Link to="/about" className="hover:underline">About Us</Link></li>
              <li><Link to="/contact" className="hover:underline">Contact</Link></li>
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Our Services</h3>
            <ul className="space-y-2">
              <li><Link to="/services" className="hover:underline">Website Design</Link></li>
              <li><Link to="/services" className="hover:underline">E-Commerce Solutions</Link></li>
              <li><Link to="/services" className="hover:underline">SEO Optimization</Link></li>
              <li><Link to="/services" className="hover:underline">Digital Marketing</Link></li>
              <li><Link to="/services" className="hover:underline">Branding Solutions</Link></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <Mail className="mr-2 h-5 w-5" />
                <a href="mailto:komendominic3@gmail.com" className="hover:underline">
                  komendominic3@gmail.com
                </a>
              </li>
              <li className="flex items-center">
                <Phone className="mr-2 h-5 w-5" />
                <a href="tel:+254724285680" className="hover:underline">
                  +254 724 285 680
                </a>
              </li>
              <li className="flex items-center">
                <MessageSquare className="mr-2 h-5 w-5" />
                <a href="https://wa.me/254724285680" className="hover:underline">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="mt-12 pt-6 border-t border-white/20 text-center">
          <p>&copy; {new Date().getFullYear()} Domax Web Solutions. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
