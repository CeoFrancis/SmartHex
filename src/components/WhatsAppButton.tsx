import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  message?: string;
  className?: string;
}

const WhatsAppButton = ({ message, className }: WhatsAppButtonProps) => {
  const whatsappNumber = "+254700000000";
  const defaultMessage = "Hello SmartHex Kenya! I'd like to inquire about your services.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message || defaultMessage)}`;

  return (
    <Button
      asChild
      className={`bg-gradient-primary hover:shadow-spark transition-all duration-300 ${className}`}
    >
      <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
        <MessageCircle className="mr-2 h-5 w-5" />
        WhatsApp Us
      </a>
    </Button>
  );
};

export default WhatsAppButton;
