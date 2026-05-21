import { motion } from 'motion/react';

export const HistorySection = () => {
  return (
    <section id="histoire" className="py-32 bg-heritage-paper overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-heritage-cream/30 -z-10" />
      
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
           className="relative"
        >
          {/* Documentary style photography layout */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="aspect-[4/5] overflow-hidden grayscale brightness-90 border-4 border-white shadow-xl transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=600&auto=format&fit=crop" 
                  alt="Détail du comptoir historique en bois verni" 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square overflow-hidden sepia-[0.2] border-4 border-white shadow-xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=600&auto=format&fit=crop" 
                  alt="Vapeur d'un steamer de 1966" 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="pt-12">
               <div className="aspect-[3/4] overflow-hidden grayscale brightness-75 border-4 border-white shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1512152272829-e3139592d56f?q=80&w=600&auto=format&fit=crop" 
                  alt="Mains d'un employé préparant un hot-dog" 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-8 p-4 bg-heritage-red text-white font-mono text-[10px] uppercase tracking-widest text-center shadow-lg">
                Archives Photographiques <br/> Jonquière 1966-2026
              </div>
            </div>
          </div>
          
          {/* Subtle overlay text */}
          <div className="absolute -bottom-10 -right-10 bg-heritage-paper p-6 paper-shadow max-w-[200px] hidden lg:block transform rotate-6 border border-heritage-ink/10">
            <p className="font-serif italic text-sm text-heritage-ink/80 leading-snug">
              "Le bruit du comptoir, l'odeur des oignons... rien n'a changé. C'est ça, la promesse du Pavillon."
            </p>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1, delay: 0.2 }}
           className="space-y-8"
        >
          <div className="inline-block px-3 py-1 bg-heritage-ink text-white font-mono text-xs uppercase tracking-widest">
            Depuis 1966
          </div>
          
          <h2 className="font-serif text-5xl md:text-6xl font-black text-heritage-ink leading-none uppercase">
            Une Institution <br/> Québécoise <br/> 
            <span className="text-heritage-red underline decoration-wavy">Immortelle</span>
          </h2>
          
          <div className="space-y-6 font-serif text-lg leading-relaxed text-heritage-ink/90 italic">
            <p className="first-letter:text-5xl first-letter:font-black first-letter:mr-3 first-letter:float-left first-letter:text-heritage-red">
              Au Pavillon du Hot-Dog, la simplicité est une tradition. Fondé en 1966, notre établissement est resté fidèle à ses racines saguenéennes, loin des modes passagères.
            </p>
            <p>
              Notre recette ? Des classiques parfaitement exécutés, servis rapidement sur le comptoir. Des soirées d'après-match aux dîners de semaine, le Pavillon est un point de repère à Jonquière où l’on vient chercher l'authenticité d'un vrai casse-croûte local.
            </p>
          </div>

          <div className="pt-8 border-t border-heritage-ink/20 flex gap-12 flex-wrap">
            <div>
              <p className="font-mono text-xs opacity-50 uppercase mb-1">Fondé en</p>
              <p className="font-serif font-black text-3xl">1966</p>
            </div>
            <div>
              <p className="font-mono text-xs opacity-50 uppercase mb-1">Localisation</p>
              <p className="font-serif font-black text-3xl">Jonquière</p>
            </div>
            <div>
              <p className="font-mono text-xs opacity-50 uppercase mb-1">Philosophie</p>
              <p className="font-serif font-black text-2xl italic underline decoration-heritage-red">Comptant</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
