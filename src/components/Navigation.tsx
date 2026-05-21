import { motion } from 'motion/react';
import { HeritageLogo } from './HeritageLogo';

export const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-heritage-paper/95 backdrop-blur-md border-b border-heritage-ink/10 py-4 px-4 sm:px-6 md:px-12 flex justify-between items-center overflow-hidden">
      <div className="flex items-center gap-4 shrink-0 mr-4">
        <HeritageLogo size={42} />
        <span className="font-serif font-bold text-base md:text-lg uppercase tracking-widest hidden md:block">
          Pavillon du Hot-Dog
        </span>
      </div>
      
      <div className="flex gap-4 sm:gap-8 items-center shrink-0">
        <a href="#menu" className="font-serif text-xs sm:text-sm uppercase tracking-tighter hover:text-heritage-red transition-colors">Le Menu</a>
        <a href="#histoire" className="font-serif text-xs sm:text-sm uppercase tracking-tighter hover:text-heritage-red transition-colors">Notre Histoire</a>
        <div className="hidden sm:block h-6 w-[1px] bg-heritage-ink/20"></div>
        <div className="hidden sm:flex flex-col items-end">
          <span className="font-mono text-[10px] uppercase opacity-60">Jonquière, QC</span>
          <span className="font-serif text-sm font-bold tracking-tight">Argent comptant seulement</span>
        </div>
      </div>
    </nav>
  );
};
