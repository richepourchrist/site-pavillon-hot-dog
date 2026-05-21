import { motion } from 'motion/react';

const MENU_ITEMS = [
  { category: "Les Steamés", items: [
    { name: "Hot-Dog Steamé", price: "2.75", desc: "Le classique, pain vapeur, chou, moutarde, oignon." },
    { name: "Michigan", price: "3.50", desc: "Sauce à la viande maison." },
    { name: "Le Tout-Garni Spécial", price: "3.25", desc: "La totale, recette originale '66." },
  ]},
  { category: "Les Frites", items: [
    { name: "Petite Frite", price: "4.00", desc: "Patates locales, coupées main, blanchies deux fois." },
    { name: "Grosse Frite", price: "6.50", desc: "Le format familial." },
    { name: "Poutine Classique", price: "8.50", desc: "Fromage en grain frais du jour, sauce brune secrète." },
  ]},
  { category: "Boissons", items: [
    { name: "Liqueur Douce", price: "2.00", desc: "Bouteille en vitre si disponible." },
    { name: "Lait au Chocolat", price: "2.50", desc: "Format classique." },
    { name: "Café", price: "1.75", desc: "Toujours chaud, toujours noir." },
  ]}
];

export const MenuSection = () => {
  return (
    <section id="menu" className="py-24 bg-heritage-cream border-b border-heritage-ink/10">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-20">
          <h3 className="font-mono text-sm uppercase tracking-[0.5em] mb-4 opacity-70">SÉLECTION DU COMPTOIR</h3>
          <h2 className="font-serif text-5xl md:text-7xl font-black uppercase text-heritage-ink">La Carte Officielle</h2>
          <div className="inline-block bg-heritage-red h-1.5 w-32 mt-4" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16">
          {MENU_ITEMS.map((section, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col"
            >
              <h4 className="font-serif text-2xl font-bold border-b-2 border-heritage-ink pb-4 mb-8 uppercase italic flex justify-between items-end">
                {section.category}
                <span className="font-mono text-xs opacity-50 font-normal tracking-widest">1966</span>
              </h4>
              
              <div className="space-y-10">
                {section.items.map((item, i) => (
                  <div key={i} className="group">
                    <div className="flex justify-between items-baseline mb-2 border-b border-dashed border-heritage-ink/20 pb-1 group-hover:border-heritage-red transition-colors">
                      <span className="font-serif font-bold text-xl uppercase tracking-tighter group-hover:text-heritage-red transition-colors">
                        {item.name}
                      </span>
                      <span className="font-mono font-bold text-lg">{item.price}$</span>
                    </div>
                    <p className="font-serif italic text-heritage-ink/60 text-sm leading-snug">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 p-8 border-4 border-heritage-ink bg-heritage-paper text-center paper-shadow max-w-2xl mx-auto transform -rotate-1">
          <p className="font-mono text-xs uppercase tracking-widest mb-2 opacity-50 text-heritage-red">AVIS IMPORTANT</p>
          <h4 className="font-serif text-2xl font-black mb-4">"ON INVESTIT DANS LE GOÛT, PAS DANS LES TERMINAUX."</h4>
          <p className="font-serif italic text-lg mb-6">Pour préserver nos prix et notre rapidité légendaire, nous acceptons uniquement l'argent comptant.</p>
          <div className="flex justify-center flex-wrap gap-4">
             <div className="border border-heritage-ink/20 px-4 py-1 text-xs font-mono uppercase">Pas de Débit</div>
             <div className="border border-heritage-ink/20 px-4 py-1 text-xs font-mono uppercase">Pas de Crédit</div>
             <div className="bg-heritage-ink text-heritage-paper px-4 py-1 text-xs font-mono uppercase font-bold">COMPTANT SEULEMENT</div>
          </div>
        </div>
      </div>
    </section>
  );
};
