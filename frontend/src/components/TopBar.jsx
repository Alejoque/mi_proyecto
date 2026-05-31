import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

const TopBar = () => {
  return (
    <div
      className="hidden lg:block bg-[#064E3B] text-emerald-50 text-xs"
      data-testid="top-bar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-10">
        <div className="flex items-center gap-6">
          <a
            href="mailto:almacentransformadores@gmail.com"
            className="flex items-center gap-2 hover:text-white transition-colors"
            data-testid="topbar-email-link"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>almacentransformadores@gmail.com</span>
          </a>
          <a
            href="https://wa.me/573194660493?text=Hola,%20estoy%20interesado%20en%20sus%20productos."
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-white transition-colors"
            data-testid="topbar-phone-link"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>+57 319 466 0493</span>
          </a>
          <span className="hidden xl:flex items-center gap-2 text-emerald-200/80">
            <MapPin className="w-3.5 h-3.5" />
            Calle 52A #56-42, Medellín — Colombia
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-emerald-200/70 tracking-[0.2em] uppercase text-[10px]">
            Síguenos
          </span>
          <a href="https://fb.com" target="_blank" rel="noreferrer" data-testid="social-facebook" className="hover:text-white">
            <Facebook className="w-3.5 h-3.5" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" data-testid="social-instagram" className="hover:text-white">
            <Instagram className="w-3.5 h-3.5" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" data-testid="social-twitter" className="hover:text-white">
            <Twitter className="w-3.5 h-3.5" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" data-testid="social-linkedin" className="hover:text-white">
            <Linkedin className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
