import React from 'react';
import { Language } from '../data/solemarData';
import { ContactSection } from '../components/ContactSection';

interface ContactPageProps {
  lang: Language;
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang }) => {
  return (
    <div className="bg-[#FAFBFC]">
      <section className="bg-[#122B5C] text-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-4">
          <p className="text-xs font-bold tracking-[0.22em] text-[#F9A8C9]">
            {lang === 'ar' ? 'تواصل معنا · صفاقس وتونس' : 'SFAX & TUNIS · SUPPORT 7J/7'}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            {lang === 'ar' ? 'SOLEMAR – اتصل بنا' : 'SOLEMAR – Contact & Showrooms'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            {lang === 'ar'
              ? 'فريقنا التجاري في صفاقس وتونس في خدمتكم للإجابة عن استفساراتكم وطلبات عروض الأسعار.'
              : 'Visitez notre usine à Sfax ou notre agence de Tunis La Soukra, ou contactez nos conseillers par téléphone, email ou WhatsApp.'}
          </p>
        </div>
      </section>

      <ContactSection lang={lang} compactHeader />
    </div>
  );
};
