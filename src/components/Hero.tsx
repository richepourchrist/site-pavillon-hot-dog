import { motion } from 'motion/react';

export const SteamEffect = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25 mix-blend-screen z-10">
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "110%", x: `${20 + i * 20}%`, opacity: 0, scale: 0.6 }}
          animate={{ 
            y: "-30%", 
            opacity: [0, 0.35, 0],
            scale: [0.6, 1.3, 1.8],
            x: [`${20 + i * 20}%`, `${23 + i * 20}%`, `${17 + i * 20}%`]
          }}
          transition={{ 
            duration: 9 + i * 3, 
            repeat: Infinity, 
            delay: i * 2,
            ease: "linear"
          }}
          style={{ willChange: "transform, opacity" }}
          className="absolute bottom-0 w-48 h-48 bg-gradient-to-t from-white/10 via-white/5 to-transparent rounded-full blur-2xl transform-gpu"
        />
      ))}
    </div>
  );
};

export const Hero = () => {
  return (
    <section className="relative min-h-[650px] lg:h-screen lg:min-h-[720px] flex flex-col items-center justify-center pt-28 pb-16 overflow-hidden border-b-8 border-heritage-wood">
      <SteamEffect />
      {/* Background Image Placeholder / Description Layer */}

      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-heritage-ink/50 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=1400&auto=format&fit=crop" 
          alt="Atmosphère de vapeur d'un snack vintage au Québec"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover filter sepia-[0.3] brightness-75 grayscale-[0.2]"
        />
      </div>

      <div className="relative z-20 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-6 md:mb-8"
        >
          <h2 className="font-serif italic text-[#FDFCF7] text-xl md:text-3xl mb-1 md:mb-2">Jonquière, Saguenay</h2>
          <h1 className="font-serif font-black text-[#FDFCF7] text-5xl md:text-8xl leading-none tracking-tighter uppercase drop-shadow-xl">
            Pavillon du <br/>
            <span className="text-heritage-red bg-[#FDFCF7] px-4 py-1.5 md:py-2 inline-block transform -rotate-2 mt-3 md:mt-4">Hot Dog</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1.5 }}
          className="flex flex-col items-center"
        >
          <div className="h-12 md:h-16 w-[1px] bg-[#FDFCF7]/30 mb-6 md:mb-8" />
          <p className="font-serif text-[#FDFCF7] text-[#FDFCF7]/90 text-lg md:text-2xl max-w-xl italic leading-relaxed mb-8 md:mb-12 px-2">
            "Une capsule temporelle où la vapeur des steamés rencontre l'histoire du Saguenay depuis 1966."
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg sm:max-w-none px-4 sm:px-0 justify-center">
            <a 
              href="#menu" 
              className="bg-heritage-red text-[#FDFCF7] px-8 py-3 rounded-none font-serif text-base sm:text-lg tracking-widest hover:scale-105 transition-transform border-2 border-heritage-red uppercase text-center block"
            >
              Commander
            </a>
            <div className="bg-white/10 backdrop-blur-md text-[#FDFCF7] border-2 border-white/30 px-6 sm:px-8 py-3 rounded-none font-serif text-sm sm:text-lg tracking-widest uppercase items-center justify-center flex text-center">
              Argent Comptant seulement
            </div>
          </div>
        </motion.div>
      </div>

      {/* Aesthetic detail: the "Counter" edge */}
      <div className="absolute bottom-0 w-full h-12 bg-heritage-wood shadow-2xl z-30" />
    </section>
  );
};
