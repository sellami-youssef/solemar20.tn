import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { SolemarLogo } from './SolemarLogo';
import { Language, PageRoute, UI_COPY } from '../data/solemarData';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  lang: Language;
  onToggleLang: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  lang,
  onToggleLang,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = UI_COPY[lang].nav;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; route: PageRoute; matchRoutes?: PageRoute[] }[] = [
    { label: copy.accueil, route: 'accueil' },
    {
      label: copy.matelas,
      route: 'matelas',
      matchRoutes: ['matelas', 'matelas-ressorts', 'matelas-mousse', 'divers'],
    },
    { label: copy.aPropos, route: 'a-propos' },
    { label: copy.hotellerie, route: 'hotellerie' },
    { label: copy.pointsDeVente, route: 'points-de-vente' },
    { label: copy.contact, route: 'contact' },
  ];

  const handleLinkClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-white/95 border-b border-slate-200/90 shadow-xs'
          : 'bg-[#FAFBFC]/92 border-b border-slate-200/60'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark only */}
        <button
          type="button"
          onClick={() => handleLinkClick('accueil')}
          className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#122B5C] rounded-md cursor-pointer"
          aria-label="SOLEMAR Tunisie — Accueil"
        >
          <SolemarLogo compact />
        </button>

        {/* Zone 2: 6 concise single-line navigation links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-slate-600"
        >
          {navItems.map((item) => {
            const isActive =
              currentPage === item.route ||
              (item.matchRoutes && item.matchRoutes.includes(currentPage));
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#122B5C] ${
                  isActive
                    ? 'text-[#122B5C] font-semibold'
                    : 'text-slate-600 hover:text-[#122B5C]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full transition-transform duration-200 origin-left ${
                    isActive
                      ? 'bg-[#E1007A] scale-x-100'
                      : 'bg-[#122B5C] scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action CTA (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide text-white bg-[#122B5C] hover:bg-[#0B1B3B] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E1007A]"
          >
            {copy.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#122B5C] hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-5 py-5 space-y-2 shadow-lg">
          {navItems.map((item) => {
            const isActive =
              currentPage === item.route ||
              (item.matchRoutes && item.matchRoutes.includes(currentPage));
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`w-full text-start px-4 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#F9EBF0] text-[#E1007A] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <div className="inline-flex items-center rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => onToggleLang('fr')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  lang === 'fr' ? 'bg-white text-[#122B5C] shadow-xs' : 'text-slate-600'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('ar')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  lang === 'ar' ? 'bg-white text-[#122B5C] shadow-xs' : 'text-slate-600'
                }`}
              >
                العربية
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="px-4 py-2.5 text-xs font-semibold text-white bg-[#122B5C] rounded-lg whitespace-nowrap cursor-pointer"
            >
              {copy.cta}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
