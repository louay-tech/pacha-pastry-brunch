import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Instagram, MapPin, Phone, MessageCircle, ArrowRight, Star } from "lucide-react";
import MenuSection from "@/components/MenuSection";
import InfoSections from "@/components/InfoSections";

export default function Index() {
  return (
    <div className="overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="relative h-[100vh] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/31479308/pexels-photo-31479308.jpeg"
            alt="Pacha Pastry & Brunch"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-secondary font-sans tracking-[0.5em] uppercase text-sm mb-4 font-semibold">
              Bienvenue au Pacha
            </h2>
            <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-6 tracking-tight">
              Pacha Pastry & Brunch
            </h1>
            <p className="text-white/80 text-lg md:text-2xl font-serif italic mb-10 max-w-2xl mx-auto">
              Refined Brunch & Artisan Pastry in the heart of Bir El Djir.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-secondary text-primary-foreground hover:bg-secondary/90 px-8 py-7 text-lg rounded-none transition-transform hover:scale-105" asChild>
                <a href="#menu">View Menu</a>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary px-8 py-7 text-lg rounded-none transition-transform hover:scale-105" asChild>
                <a href="https://www.instagram.com/pacha_pastry_brunch" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <Instagram className="h-5 w-5" /> Instagram
                </a>
              </Button>
            </div>
            
            <div className="mt-12 flex flex-wrap justify-center gap-6 text-white/60 text-sm uppercase tracking-widest">
              <a href="#visit" className="flex items-center gap-2 hover:text-secondary transition-colors">
                <MapPin className="h-4 w-4" /> Bir El Djir, Algeria
              </a>
              <a href="tel:0540389630" className="flex items-center gap-2 hover:text-secondary transition-colors">
                <Phone className="h-4 w-4" /> 0540 38 96 30
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center"
        >
          <span className="text-[10px] uppercase tracking-widest mb-2">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-6 md:px-12 lg:px-24 bg-background relative overflow-hidden">
        {/* Floating Decorative Text */}
        <div className="absolute top-20 -left-10 text-[10vw] font-serif font-bold text-primary/5 select-none pointer-events-none whitespace-nowrap -rotate-6">
          L'ART DE VIVRE
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 aspect-[4/5] overflow-hidden">
              <img
                src="https://images.pexels.com/photos/29353010/pexels-photo-29353010.jpeg"
                alt="Pacha Brunch Setup"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 z-0 w-2/3 aspect-square bg-primary/5 border border-primary/10" />
            <div className="absolute -top-6 -left-6 z-20 bg-secondary p-6 text-primary-foreground shadow-xl hidden md:block">
              <p className="text-3xl font-serif italic mb-1">"The best brunch in town"</p>
              <div className="flex text-primary-foreground/80">
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-secondary font-sans tracking-[0.3em] uppercase text-xs mb-4 font-semibold">Our Story</h3>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary leading-tight mb-6">
                A Touch of Paris in Algeria
              </h2>
              <div className="w-20 h-1 bg-secondary mb-8" />
            </div>
            
            <p className="text-lg text-foreground/80 leading-relaxed font-serif">
              Pacha Pastry & Brunch is a refined brunch destination offering artisan pastries, gourmet brunch plates, and specialty coffee in a warm and elegant atmosphere.
            </p>
            
            <p className="text-foreground/70 leading-relaxed font-sans italic border-l-4 border-secondary pl-6">
              "Every dish is carefully prepared with fresh ingredients and a touch of creativity to create a memorable brunch experience."
            </p>

            <div className="pt-6">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white group rounded-none px-8 py-6 w-full md:w-auto" asChild>
                <a href="#menu">
                  Our Philosophy <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MENU SECTION */}
      <MenuSection />

      {/* INFO SECTIONS */}
      <InfoSections />

      {/* FOOTER IS HANDLED BY LAYOUT */}
    </div>
  );
}
