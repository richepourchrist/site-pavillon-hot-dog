import { motion } from 'motion/react';

const SLOGANS = [
  "L'AUTHENTICITÉ NE PREND PAS LA CARTE.",
  "DEPUIS 1966, LA PAROLE D'HONNEUR ET L'ARGENT COMPTANT.",
  "SIMPLICITÉ DANS L'ASSIETTE, FIDÉLITÉ DANS LE PORTEFEUILLE.",
  "PAS DE PUCE, PAS DE CODE. JUSTE DU GOÛT ET DU CHANGE.",
  "ON INVESTIT DANS LES STEAMÉS, PAS DANS LES TERMINAUX.",
  "COMME EN 66 : MONNAIE SONNANTE ET TRÉBUCHANTE.",
  "RIEN QU'DU VRAI. COMPTANT SEULEMENT."
];

export const CashOnlyBanner = () => {
  return (
    <div className="bg-heritage-red py-6 border-y-4 border-heritage-ink overflow-hidden relative">
      <div className="flex whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          style={{ willChange: "transform" }}
          className="flex gap-20 items-center shrink-0 transform-gpu"
        >
          {[...SLOGANS, ...SLOGANS].map((slogan, i) => (
            <div key={i} className="flex gap-20 items-center">
              <span className="text-white font-serif font-black text-2xl md:text-3xl uppercase italic tracking-tighter engraved-text">
                {slogan}
              </span>
              <div className="w-4 h-4 bg-white rotate-45" />
            </div>
          ))}
        </motion.div>
      </div>
      
      {/* Visual noise/grain overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/concrete-wall.png')]" />
    </div>
  );
};
