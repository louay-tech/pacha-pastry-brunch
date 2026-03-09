import { motion } from "framer-motion";
import { Instagram, MapPin, Clock, Calendar, ExternalLink, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const INSTA_IMAGES = [
  "https://images.pexels.com/photos/2074124/pexels-photo-2074124.jpeg",
  "https://images.pexels.com/photos/28496565/pexels-photo-28496565.jpeg",
  "https://images.pexels.com/photos/1346340/pexels-photo-1346340.jpeg",
  "https://images.pexels.com/photos/34718258/pexels-photo-34718258.jpeg",
];

export default function InfoSections() {
  return (
    <div className="bg-background">
      {/* INSTAGRAM GALLERY */}
      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="space-y-4">
              <h3 className="text-secondary font-sans tracking-[0.3em] uppercase text-xs font-semibold">Join Our Community</h3>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary">@pacha_pastry_brunch</h2>
            </div>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-none px-8 py-6 group" asChild>
              <a href="https://www.instagram.com/pacha_pastry_brunch" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                Follow Us <Instagram className="h-4 w-4 transition-transform group-hover:scale-110" />
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {INSTA_IMAGES.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative aspect-square overflow-hidden cursor-pointer"
              >
                <img
                  src={img}
                  alt={`Pacha Instagram ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <Instagram className="text-white h-8 w-8" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VISIT STORE SECTION */}
      <section id="visit" className="py-24 px-6 md:px-12 lg:px-24 bg-primary text-primary-foreground relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-10"
          >
            <div className="space-y-4">
              <h3 className="text-secondary font-sans tracking-[0.3em] uppercase text-xs font-semibold">Visit Our Store</h3>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">Find Us in Bir El Djir</h2>
              <div className="w-20 h-1 bg-secondary" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-secondary/20 p-3">
                    <MapPin className="h-6 w-6 text-secondary" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif font-bold text-lg">Address</p>
                    <p className="text-primary-foreground/70 text-sm leading-relaxed">
                      PC88+9XH, <br />
                      Bir El Djir, Algeria
                    </p>
                    <a 
                      href="https://www.google.com/maps/search/PC88%2B9XH,+Bir+El+Djir,+Algeria" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-secondary hover:underline pt-2"
                    >
                      Get Directions <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-secondary/20 p-3">
                    <Clock className="h-6 w-6 text-secondary" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif font-bold text-lg">Opening Hours</p>
                    <div className="text-primary-foreground/70 text-sm space-y-2">
                      <div className="flex justify-between gap-4">
                        <span>Mon – Thu</span>
                        <span className="text-secondary">08:00 – 23:00</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span>Friday</span>
                        <span className="text-red-400 font-semibold uppercase text-[10px] tracking-widest">Closed</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span>Sat – Sun</span>
                        <span className="text-secondary">08:00 – 23:00</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <Button size="lg" className="bg-secondary text-primary-foreground hover:bg-secondary/90 rounded-none px-10 py-7 text-base font-semibold transition-transform hover:scale-105" asChild>
                <a href="tel:0540389630" className="flex items-center gap-3">
                  <Phone className="h-5 w-5" /> Book Your Table Now
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square md:aspect-video lg:aspect-square bg-background/10 border border-white/10 overflow-hidden relative group shadow-2xl">
              {/* This would be an interactive map if we had an API key. Using an elegant placeholder */}
              <img
                src="https://images.pexels.com/photos/5644675/pexels-photo-5644675.jpeg"
                alt="Store Exterior"
                className="w-full h-full object-cover brightness-50 contrast-125"
              />
              <div className="absolute inset-0 flex items-center justify-center flex-col text-center p-8">
                <div className="bg-secondary p-5 rounded-full mb-4 animate-pulse">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <h4 className="text-2xl font-serif font-bold text-white mb-2">Visit Our Café</h4>
                <p className="text-white/70 max-w-xs text-sm leading-relaxed mb-6 italic font-serif">
                  "Experience the ambiance and aroma of freshly baked pastries and specialty coffee."
                </p>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary rounded-none" asChild>
                  <a
                    href="https://www.google.com/maps/search/PC88%2B9XH,+Bir+El+Djir,+Algeria"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in Google Maps
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
