import React from 'react';
import { MapPin, Phone, Mail, Printer } from 'lucide-react';
import { SolemarLogo } from './SolemarLogo';
import { Language, PageRoute, SOLEMAR_CONTACT, UI_COPY } from '../data/solemarData';

interface FooterProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onToggleLang, onNavigate }) => {
  const copy = UI_COPY[lang];

  const socialLinks = [
    {
      name: 'LinkedIn',
      href: SOLEMAR_CONTACT.social.linkedin,
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: SOLEMAR_CONTACT.social.instagram,
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: SOLEMAR_CONTACT.social.facebook,
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: SOLEMAR_CONTACT.social.youtube,
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
  ];

  const navLinks: { label: string; route: PageRoute }[] = [
    { label: copy.nav.accueil, route: 'accueil' },
    { label: copy.nav.matelas, route: 'matelas' },
    { label: copy.nav.aPropos, route: 'a-propos' },
    { label: copy.nav.hotellerie, route: 'hotellerie' },
    { label: copy.nav.pointsDeVente, route: 'points-de-vente' },
    { label: copy.nav.contact, route: 'contact' },
  ];

  return (
    <footer className="bg-[#0B1B3B] text-slate-200 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <SolemarLogo inverted />
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {copy.footer.description}
            </p>
            <div className="inline-flex items-center rounded-lg bg-white/8 p-1 border border-white/10">
              <button
                type="button"
                onClick={() => onToggleLang('fr')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  lang === 'fr' ? 'bg-white text-[#122B5C]' : 'text-slate-300 hover:text-white'
                }`}
              >
                Français
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('ar')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  lang === 'ar' ? 'bg-white text-[#122B5C]' : 'text-slate-300 hover:text-white'
                }`}
              >
                العربية
              </button>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-white/60">
              {copy.footer.navTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-white/60">
              {copy.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <a
                  href={SOLEMAR_CONTACT.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 hover:text-white transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#D62869] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{lang === 'ar' ? SOLEMAR_CONTACT.addressAr : SOLEMAR_CONTACT.address}</span>
                </a>
              </li>
              <li>
                <a
                  href={SOLEMAR_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D62869] shrink-0" aria-hidden="true" />
                  <span dir="ltr">{SOLEMAR_CONTACT.phone}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-slate-300 tabular-nums">
                <Printer className="w-4 h-4 text-[#D62869] shrink-0" aria-hidden="true" />
                <span dir="ltr">{SOLEMAR_CONTACT.fax}</span>
              </li>
              <li>
                <a
                  href={SOLEMAR_CONTACT.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#D62869] shrink-0" aria-hidden="true" />
                  <span>{SOLEMAR_CONTACT.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-white/60">
              {copy.footer.socialTitle}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="w-10 h-10 rounded-lg bg-white/8 border border-white/12 flex items-center justify-center text-slate-200 hover:bg-[#D62869] hover:border-[#D62869] hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{copy.footer.rights}</p>
          <p className="tabular-nums">ISO 9001:2015 · Sfax &amp; Tunis</p>
        </div>
      </div>
    </footer>
  );
};
