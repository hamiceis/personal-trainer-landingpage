import React from "react";
import { config } from "../data/config";
import { MessageCircle } from "lucide-react";

interface ButtonProps {
  text: string;
  primary?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  text,
  primary = true,
  fullWidth = false,
  onClick,
  className = "",
}) => {
  const whatsappUrl = `${config.whatsappUrl}?text=${encodeURIComponent(
    config.whatsappMessage
  )}`;

  if (primary) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={`group relative inline-flex h-16 cursor-pointer items-center justify-center rounded-full border-0 bg-primary px-10 py-4 font-black text-white transition-all duration-300 hover:scale-105 hover:bg-secondary shadow-2xl overflow-hidden ${
          fullWidth ? "w-full" : "w-auto"
        } ${className}`}
      >
        <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-linear-gradient-to-r from-transparent to-white opacity-40 animate-shine" />
        <span className="relative z-10 flex items-center gap-3 text-lg tracking-wide uppercase">
          <MessageCircle className="w-6 h-6" />
          {text}
        </span>
      </a>
    );
  }

  // Secondary Button (Standard Green for WhatsApp or Alternative)
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-center gap-2 font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg text-lg bg-[#25D366] text-white hover:bg-[#128C7E] shadow-green-500/30 ${
        fullWidth ? "w-full" : "w-auto"
      } ${className}`}
      onClick={onClick}
    >
      <MessageCircle className="w-6 h-6" />
      {text}
    </a>
  );
};
