import React from 'react';
import { FILIALES_DATA, Language, UI_COPY } from '../data/solemarData';
import { SubsidiaryLogo } from './SolemarLogo';
import { ScrollReveal, StaggerRevealGroup, StaggerRevealItem } from './ScrollReveal';

interface NosFilialesSectionProps {
  lang: Language;
}

export const NosFilialesSection: React.FC<NosFilialesSectionProps> = ({ lang }) => {
  const copy = UI_COPY[lang].filiales;

  return (
    <section
      aria-labelledby="nos-filiales-heading"
      className="py-20 sm:py-24 bg-[#F4F4F6] border-t border-slate-200/80"
    >
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#E1007A] mb-2.5">
            {copy.kicker}
          </p>
          <h2
            id="nos-filiales-heading"
            className="text-3xl sm:text-4xl font-semibold tracking-wide text-[#0F172A]"
          >
            {copy.title}
          </h2>
          <div
            className="w-10 h-[3px] bg-[#E1007A] mx-auto mt-3.5 rounded-full"
            aria-hidden="true"
          />
        </ScrollReveal>

        <StaggerRevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-10 items-stretch">
          {FILIALES_DATA.map((filiale) => (
            <StaggerRevealItem key={filiale.id}>
              <a
                href={filiale.url}
                target="_blank"
                rel="noopener noreferrer"
                title={lang === 'ar' ? filiale.nameAr : filiale.name}
                aria-label={`${lang === 'ar' ? filiale.nameAr : filiale.name} — ${copy.visitSite}`}
                className="group flex items-center justify-center h-36 sm:h-40 bg-white px-6 py-5 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-slate-900/8 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E1007A]"
              >
                <SubsidiaryLogo id={filiale.id} />
              </a>
            </StaggerRevealItem>
          ))}
        </StaggerRevealGroup>
      </div>
    </section>
  );
};
