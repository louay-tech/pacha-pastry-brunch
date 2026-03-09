import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-primary text-primary-foreground py-16 px-6 sm:px-12 lg:px-24 border-t border-border">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        {/* Brand & Socials */}
        <div className="space-y-6">
          <Link to="/" className="inline-block group">
            <h2 className="text-3xl font-serif font-bold tracking-tighter text-primary-foreground">
              PACHA
              <span className="block text-[12px] tracking-[0.4em] font-sans font-normal text-secondary uppercase transition-colors">
                PASTRY & BRUNCH
              </span>
            </h2>
          </Link>
          <p className="text-primary-foreground/70 max-w-xs leading-relaxed font-sans text-sm">
            Experience the elegance of Parisian-style brunch and artisanal pastries in the heart of Bir El Djir.
          </p>
          <div className="flex items-center space-x-5 pt-2">
            <a
              href="https://www.instagram.com/pacha_pastry_brunch"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-secondary transition-colors"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="https://www.facebook.com/iyedosalhi"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-secondary transition-colors"
            >
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-secondary font-serif font-semibold text-lg mb-6 tracking-wide">Quick Links</h3>
          <ul className="space-y-4 text-sm font-sans text-primary-foreground/70">
            <li><a href="#about" className="hover:text-secondary transition-colors">Our Story</a></li>
            <li><a href="#menu" className="hover:text-secondary transition-colors">Brunch Menu</a></li>
            <li><a href="#visit" className="hover:text-secondary transition-colors">Visit Store</a></li>
            <li><Link to="/notfound" className="hover:text-secondary transition-colors">Press & Media</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h3 className="text-secondary font-serif font-semibold text-lg mb-6 tracking-wide">Contact Us</h3>
          <div className="space-y-4 text-sm font-sans text-primary-foreground/70">
            <div className="flex items-start space-x-3">
              <Phone className="h-5 w-5 text-secondary shrink-0" />
              <div className="space-y-1">
                <p>0540389630</p>
                <p>0559106487</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-secondary shrink-0" />
              <p>yassine.1987.salhi@hotmail.com</p>
            </div>
          </div>
        </div>

        {/* Store Location */}
        <div className="space-y-6">
          <h3 className="text-secondary font-serif font-semibold text-lg mb-6 tracking-wide">Visit Us</h3>
          <div className="space-y-4 text-sm font-sans text-primary-foreground/70">
            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-secondary shrink-0" />
              <p className="leading-relaxed">PC88+9XH, Bir El Djir, Algeria</p>
            </div>
            <div className="pt-2 text-xs leading-relaxed text-primary-foreground/50 italic font-sans">
              Mon – Thu: 08:00 – 23:00 <br />
              Fri: Closed <br />
              Sat – Sun: 08:00 – 23:00
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-16 mt-16 border-t border-primary-foreground/10 text-center">
        <p className="text-primary-foreground/40 text-[10px] uppercase tracking-widest font-sans">
          &copy; {currentYear} Pacha Pastry & Brunch. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
