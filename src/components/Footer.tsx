import { HeritageLogo } from './HeritageLogo';

export const Footer = () => {
  return (
    <footer className="bg-heritage-wood text-[#FDFCF7] py-24 border-t-8 border-heritage-red">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <HeritageLogo size={80} />
          <p className="font-serif italic text-lg leading-relaxed opacity-80">
            "Le Pavillon, c’est plus qu’un casse-croûte. C’est la mémoire gourmande du Saguenay depuis soixante ans."
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="font-serif font-black text-xl uppercase tracking-widest border-b border-[#FDFCF7]/20 pb-2">Adresse</h4>
          <p className="font-serif text-lg leading-snug">
            2088 Rue Saint-Dominique,<br/>
            Jonquière, QC<br/>
            G7X 2B8
          </p>
          <a 
            href="https://www.google.com/maps/search/?api=1&query=2088+Rue+Saint-Dominique,+Jonquière,+QC+G7X+2B8" 
            target="_blank" 
            rel="noreferrer"
            className="inline-block font-mono text-[10px] uppercase tracking-widest bg-[#FDFCF7] text-[#2D1B19] px-4 py-1.5 hover:bg-heritage-red hover:text-white transition-colors"
          >
            Itinéraire Google Maps
          </a>
          <div className="pt-6 space-y-3 font-serif border-t border-[#FDFCF7]/10 mt-6">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-wider block opacity-50">Téléphone</span>
              <a href="tel:(418)547-4533" className="text-lg font-bold hover:text-heritage-red transition-colors block mt-0.5">
                (418) 547-4533
              </a>
            </div>
            <div>
              <span className="font-mono text-[9px] uppercase tracking-wider block opacity-50">Courriel</span>
              <a href="mailto:pavillonduhotdog@hotmail.com" className="hover:text-heritage-red transition-colors text-xs font-mono break-all block mt-0.5">
                pavillonduhotdog@hotmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-serif font-black text-xl uppercase tracking-widest border-b border-[#FDFCF7]/20 pb-2">Heures</h4>
          <ul className="font-mono text-xs space-y-1.5 opacity-90">
            <li className="flex justify-between"><span>LUNDI</span> <span>06h00 – 20h00</span></li>
            <li className="flex justify-between"><span>MARDI</span> <span>06h00 – 20h00</span></li>
            <li className="flex justify-between"><span>MERCREDI</span> <span>06h00 – 20h00</span></li>
            <li className="flex justify-between"><span>JEUDI</span> <span>06h00 – 22h00</span></li>
            <li className="flex justify-between text-heritage-red font-bold"><span>VENDREDI</span> <span>06h00 – 22h00</span></li>
            <li className="flex justify-between text-heritage-red font-bold"><span>SAMEDI</span> <span>06h00 – 20h00</span></li>
            <li className="flex justify-between"><span>DIMANCHE</span> <span>10h30 – 20h00</span></li>
          </ul>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-40 mt-4">
            Ouvert toute l'année, même par -40°C.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="font-serif font-black text-xl uppercase tracking-widest border-b border-[#FDFCF7]/20 pb-2">Paiement</h4>
          <div className="p-4 border-2 border-[#FDFCF7]/20 flex flex-col items-center gap-4 group hover:border-heritage-red transition-colors">
            <span className="font-mono text-[10px] uppercase opacity-60">Tradition oblige</span>
            <span className="font-serif font-black text-2xl uppercase tracking-tighter text-center">COMPTANT SEULEMENT</span>
            <div className="h-1 w-full bg-[#FDFCF7]/20 group-hover:bg-heritage-red transition-colors" />
            <p className="font-serif italic text-xs text-center opacity-70">
              Guichet automatique disponible au dépanneur du coin (2 min à pied).
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-24 pt-8 border-t border-[#FDFCF7]/10 flex flex-col md:row items-center justify-between gap-4 opacity-40">
        <p className="font-mono text-[10px] uppercase tracking-widest text-center">
          © {new Date().getFullYear()} Pavillon du Hot-Dog. Tous droits réservés.
        </p>
        <p className="font-mono text-[10px] uppercase tracking-widest text-center">
          Conçu avec fidélité historique à Jonquière.
        </p>
      </div>
    </footer>
  );
};
