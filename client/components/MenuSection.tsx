import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Coffee, Croissant, Egg, Salad, Dessert, Sandwich } from "lucide-react";

const MENU_CATEGORIES = [
  { id: "formules", label: "Formules Brunch", icon: <Croissant className="h-5 w-5" /> },
  { id: "toasts", label: "Toasts Signature", icon: <Sandwich className="h-5 w-5" /> },
  { id: "salées", label: "Gourmandises Salées", icon: <Coffee className="h-5 w-5" /> },
  { id: "oeufs", label: "Œufs Chauds", icon: <Egg className="h-5 w-5" /> },
  { id: "salades", label: "Salades", icon: <Salad className="h-5 w-5" /> },
  { id: "douceurs", label: "Douceurs", icon: <Dessert className="h-5 w-5" /> },
];

const MENU_ITEMS = {
  formules: [
    { name: "FORMULE BREAKFAST", price: "1400 DA", description: "Toast pain complet ou msemen, confiture, miel, fromage beldi, omelette ou œufs bouillis, pain baguette, jus pressé (orange ou citron), boisson chaude (café ou thé)" },
    { name: "FORMULE BRUNCH EGGS", price: "1600 DA", description: "Menemen ou Tajine Khlii ou Chakchouka, pain baguette, jus pressé (orange ou citron), boisson chaude" },
    { name: "FORMULE BRUNCH TOAST", price: "2200 DA", description: "1 toast au choix, jus pressé, boisson chaude, 1 dessert" },
  ],
  toasts: [
    { name: "TONO VERDE", price: "1400 DA", description: "Rillettes de thon, stracciatella, tomates cerises, roquette, pesto" },
    { name: "NAPPO VERT", price: "1200 DA", description: "Stracciatella, tomates cerises, graines, guacamole, ciboulette, vinaigre balsamique" },
    { name: "MAGHREB POACHED", price: "2000 DA", description: "Chakchouka maison, œuf poché, féta, roquette" },
    { name: "NORDIK TOAST", price: "1600 DA", description: "Œufs brouillés, saumon fumé, tomates cerises, guacamole, pickles de chou rouge" },
    { name: "CHAK TOAST", price: "1400 DA", description: "Chakchouka maison, volaille grillée, olives noires, tomates cerises, roquette" },
    { name: "SWEET CHÈVRE", price: "1400 DA", description: "Houmous maison, chèvre chaud croustillant, miel, noix, roquette" },
  ],
  salées: [
    { name: "THON DE TATA", price: "1200 DA", description: "Rillettes de thon maison, citron, olives noires, fromage frais, herbes fraîches" },
    { name: "GUACA LOCA", price: "650 DA", description: "Guacamole maison" },
    { name: "GREEN HOUMOUS", price: "450 DA", description: "Pois chiches, ail, citron, persil, huile de sésame, touche de miel" },
    { name: "TUNA WRAP", price: "550 DA", description: "Rillettes de thon maison, concombre, tomates, oignons rouges, sumac, salade" },
    { name: "CHICKEN WRAP", price: "600 DA", description: "Poulet émincé, sauce algérienne maison, légumes frais" },
  ],
  oeufs: [
    { name: "MENEMEN", price: "650 DA", description: "Œufs mijotés à la turque avec poivrons, tomates, oignons et mozzarella" },
    { name: "TAJINE KHLII", price: "1300 DA", description: "Œufs, viande séchée khlii, poivrons et oignons" },
    { name: "PACHA CHAKCHOUKA", price: "950 DA", description: "Œuf, chakchouka maison, merguez, fromage beldi" },
  ],
  salades: [
    { name: "SALADE GRECQUE", price: "750 DA", description: "Laitue, tomates, mozzarella, concombre, olives noires, oignon rouge" },
    { name: "SALADE COCOTTE", price: "850 DA", description: "Penne, poulet, œuf dur, edam, tomates cerises, noix, vinaigrette miel-moutarde" },
  ],
  douceurs: [
    { name: "SALADE DE FRUITS", price: "650 DA", description: "Fruits frais de saison" },
    { name: "MOUSSE AU CHOCOLAT", price: "650 DA", description: "Dessert classique fondant" },
    { name: "CARROT CAKE", price: "650 DA", description: "Servi avec caramel et glace vanille" },
    { name: "SUNNY BALI BOWL", price: "650 DA", description: "Mangue ou fruits rouges, granola, lait d’amande, beurre de cacahuète" },
    { name: "RIZ AU LAIT VANILLÉ", price: "650 DA", description: "Riz au lait, caramel, pop-corn" },
    { name: "COCO CHIA LOVE", price: "650 DA", description: "Chia, lait de coco, yaourt, miel, fruits de saison" },
    { name: "BANANAMLOU", price: "650 DA", description: "Toast, bananes caramélisées, sauce amlou, pistaches" },
    { name: "PACHA CRÊPES", price: "650 DA", description: "Sucre, confiture fraise, miel, Nutella ou Nutella banane" },
  ],
};

export default function MenuSection() {
  return (
    <section id="menu" className="py-24 px-6 md:px-12 lg:px-24 bg-background relative">
      <div className="absolute top-0 right-0 w-1/3 aspect-square bg-primary/5 -translate-y-1/2 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/4 aspect-square bg-secondary/5 translate-y-1/2 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h3 className="text-secondary font-sans tracking-[0.3em] uppercase text-xs mb-4 font-semibold">Le Menu</h3>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Signature Brunch & Pastries</h2>
          <p className="text-foreground/60 max-w-2xl mx-auto font-serif italic">
            "Savor the taste of refinement in every bite. Our menu is curated to delight your senses."
          </p>
        </motion.div>

        <Tabs defaultValue="formules" className="w-full">
          <TabsList className="w-full h-auto flex flex-nowrap md:flex-wrap justify-start md:justify-center bg-transparent gap-4 mb-16 border-b border-border pb-6 rounded-none overflow-x-auto no-scrollbar">
            {MENU_CATEGORIES.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground bg-transparent border border-border px-6 py-4 rounded-none text-foreground flex items-center gap-3 transition-all hover:border-primary font-sans uppercase tracking-widest text-[10px] whitespace-nowrap shrink-0"
              >
                {category.icon}
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <AnimatePresence mode="wait">
            {Object.entries(MENU_ITEMS).map(([key, items]) => (
              <TabsContent key={key} value={key} className="mt-0 focus-visible:outline-none">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10"
                >
                  {items.map((item, idx) => (
                    <div key={idx} className="group flex flex-col space-y-2 border-b border-dashed border-border/60 pb-8 hover:border-secondary transition-colors duration-500">
                      <div className="flex justify-between items-baseline">
                        <h4 className="text-xl font-serif font-bold text-primary group-hover:text-secondary transition-colors duration-500">
                          {item.name}
                        </h4>
                        <span className="text-secondary font-sans font-semibold tracking-tighter">
                          {item.price}
                        </span>
                      </div>
                      <p className="text-sm text-foreground/70 leading-relaxed font-sans font-light">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </motion.div>
              </TabsContent>
            ))}
          </AnimatePresence>
        </Tabs>
        
        <div className="mt-20 text-center">
          <p className="text-foreground/40 text-xs italic font-serif">
            * All prices are in Algerian Dinar (DA).
          </p>
        </div>
      </div>
    </section>
  );
}
