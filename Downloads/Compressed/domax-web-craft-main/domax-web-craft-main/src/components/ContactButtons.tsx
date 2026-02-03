
import React from 'react';
import { Button } from "@/components/ui/button";
import { Mail, Phone, MessageSquare } from 'lucide-react';

interface ContactButtonsProps {
  className?: string;
  variant?: "default" | "outline" | "secondary";
  size?: "default" | "sm" | "lg" | "icon";
}

const ContactButtons = ({ 
  className, 
  variant = "default", 
  size = "default" 
}: ContactButtonsProps) => {
  return (
    <div className={`flex flex-wrap gap-4 ${className}`}>
      <Button
        variant={variant}
        size={size}
        asChild
      >
        <a href="mailto:komendominic3@gmail.com">
          <Mail className="mr-2 h-4 w-4" />
          Email Us
        </a>
      </Button>
      
      <Button
        variant={variant}
        size={size}
        asChild
      >
        <a href="tel:+254724285680">
          <Phone className="mr-2 h-4 w-4" />
          Call Us
        </a>
      </Button>
      
      <Button
        variant={variant}
        size={size}
        asChild
      >
        <a href="https://wa.me/254724285680">
          <MessageSquare className="mr-2 h-4 w-4" />
          WhatsApp
        </a>
      </Button>
    </div>
  );
};

export default ContactButtons;
