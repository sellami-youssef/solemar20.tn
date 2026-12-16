import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { SOLEMAR_MEDIA } from '../assets/media';
import { CATEGORIES_HOME, Language, PageRoute, UI_COPY } from '../data/solemarData';
import {
  ScrollReveal,
  StaggerRevealGroup,
  StaggerRevealItem,
} from '../components/ScrollReveal';
import { Mattress3DExperience } from '../components/Mattress3DExperience';
import { LifestyleVideoTransition } from '../components/LifestyleVideoTransition';
import { NosFilialesSection } from '../components/NosFilialesSection';
import { ContactSection } from '../components/ContactSection';

interface HomePageProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onNavigate: (page: PageRoute) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  onToggleLang,
  onNavigate,
}) => {
  const copy = UI_COPY[lang];

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative bg-[#FAFAF9] pt-8 pb-16 sm:pt-12 sm:pb-20 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          {/* Subtle top utility bar inside Hero for FR / AR language switcher */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200/80"
          >
            <p className="text-xs font-semibold tracking-wide text-slate-600">
              {copy.hero.kicker}
            </p>
            <div className="inline-flex items-center rounded-lg bg-[#F3F0EC] p-1 border border-slate-200/80">
              <button
                type="button"
                onClick={() => onToggleLang('fr')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  lang === 'fr'
                    ? 'bg-white text-[#122B5C] shadow-xs'
                    : 'text-slate-600 hover:text-[#122B5C]'
                }`}
              >
                Français
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('ar')}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  lang === 'ar'
                    ? 'bg-white text-[#122B5C] shadow-xs'
                    : 'text-slate-600 hover:text-[#122B5C]'
                }`}
              >
                العربية
              </button>
            </div>
          </motion.div>

          {/* 2-Column Balanced Split Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-7 py-2">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, ease: EASE }}
                className="space-y-5"
              >
                <p className="text-xs font-bold tracking-[0.22em] text-[#E1007A]">
                  {lang === 'ar' ? 'خبير المراتب منذ 1993' : 'EXPERT DU MATELAS DEPUIS 1993'}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight text-[#122B5C] leading-[1.06] max-w-xl">
                  {copy.hero.title}
                </h1>
                <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-lg">
                  {copy.hero.subtitle}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.14, ease: EASE }}
                className="flex flex-wrap items-center gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => onNavigate('matelas')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#122B5C] hover:bg-[#E1007A] rounded-lg transition-colors whitespace-nowrap cursor-pointer shadow-sm"
                >
                  <span>{copy.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => onNavigate('a-propos')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#122B5C] bg-white hover:bg-[#F3F0EC] border border-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{copy.hero.secondaryCta}</span>
                </motion.button>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
              className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-slate-200/80 bg-[#F3F0EC] min-h-[320px] lg:min-h-[480px]"
            >
              <img
                src={SOLEMAR_MEDIA.heroShowroom}
                alt="Showroom SOLEMAR — Matelas orthopédique de luxe"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            </motion.div>
          </div>

          {/* 4-Column Trust & Value Proposition Strip with Staggered Framer Motion */}
          <StaggerRevealGroup className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {copy.hero.perks.map((perk) => (
              <StaggerRevealItem key={perk}>
                <div className="flex items-center gap-3 bg-white rounded-xl border border-slate-200/80 px-5 py-4 h-full">
                  <span className="w-7 h-7 rounded-full bg-[#FDF0F7] text-[#E1007A] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#122B5C]">
                    {perk}
                  </span>
                </div>
              </StaggerRevealItem>
            ))}
          </StaggerRevealGroup>
        </div>
      </section>

      {/* SECTION 1: 3 MAIN PRODUCT CATEGORIES (Framer Motion Staggered Reveals) */}
      <section
        aria-labelledby="categories-heading"
        className="py-20 sm:py-24 bg-white border-t border-slate-200/80"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold tracking-[0.2em] text-[#E1007A]">
                {copy.categoriesSection.kicker}
              </p>
              <h2
                id="categories-heading"
                className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#122B5C] tracking-tight"
              >
                {copy.categoriesSection.title}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              {copy.categoriesSection.subtitle}
            </p>
          </ScrollReveal>

          <StaggerRevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            {CATEGORIES_HOME.map((cat) => (
              <StaggerRevealItem key={cat.id} className="h-full">
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="group flex flex-col h-full bg-[#FAFAF9] rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:shadow-[#E1007A]/8"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3F0EC]">
                    <img
                      src={cat.image}
                      alt={cat.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col flex-1 justify-between p-7 space-y-5">
                    <div className="space-y-2.5">
                      <p className="text-xs font-semibold text-[#E1007A]">
                        {lang === 'ar' ? cat.subtitleAr : cat.subtitle}
                      </p>
                      <h3 className="font-display text-2xl sm:text-[28px] font-semibold text-[#122B5C] tracking-tight">
                        {lang === 'ar' ? cat.titleAr : cat.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {lang === 'ar' ? cat.descriptionAr : cat.description}
                      </p>
                    </div>

                    <div className="pt-2">
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={() => onNavigate(cat.id)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#122B5C] group-hover:bg-[#E1007A] rounded-lg transition-colors duration-200 whitespace-nowrap cursor-pointer"
                      >
                        <span>{copy.categoriesSection.discover}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </motion.button>
                    </div>
                  </div>
                </motion.article>
              </StaggerRevealItem>
            ))}
          </StaggerRevealGroup>
        </div>
      </section>

      {/* SECTION 2: À PROPOS – SOLEMAR (Framer Motion Scroll Choreography) */}
      <section
        aria-labelledby="about-home-heading"
        className="py-20 sm:py-28 bg-[#F3F0EC] border-t border-slate-200/80 overflow-hidden"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Factory / Production Image with subtle Framer Motion reveal */}
            <ScrollReveal direction="left" className="lg:col-span-6">
              <motion.div
                whileHover={{ scale: 1.015 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-lg shadow-[#122B5C]/5"
              >
                <div className="aspect-[4/3] w-full">
                  <img
                    src={SOLEMAR_MEDIA.aboutFactory}
                    alt="Atelier de fabrication de matelas SOLEMAR à Sfax"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Right: Exact Copy, Animated "+30 ans d'expérience", and Découvrir CTA */}
            <div className="lg:col-span-6 space-y-7">
              <ScrollReveal direction="right" delay={0.08} className="space-y-4">
                <p className="text-xs font-bold tracking-[0.2em] text-[#E1007A]">
                  SFAX · TUNISIE · ISO 9001:2015
                </p>
                <h2
                  id="about-home-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#122B5C] tracking-tight"
                >
                  {copy.aboutSection.title}
                </h2>
                <p className="text-base sm:text-[17px] text-slate-700 leading-[1.75]">
                  {copy.aboutSection.paragraph}
                </p>
              </ScrollReveal>

              {/* Separate Highlighted Animated "+30 ans d'expérience" */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.72, delay: 0.16, ease: EASE }}
                className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
              >
                <div className="space-y-1">
                  <motion.p
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, delay: 0.28, ease: EASE }}
                    className="font-display text-3xl sm:text-4xl font-bold text-[#E1007A] tabular-nums"
                  >
                    {copy.aboutSection.experience}
                  </motion.p>
                  <p className="text-xs font-medium text-slate-500">
                    {copy.aboutSection.experienceSub}
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-[#122B5C] tabular-nums">
                  1993 — 2026
                </span>
              </motion.div>

              <ScrollReveal delay={0.22}>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => onNavigate('a-propos')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#122B5C] hover:bg-[#E1007A] rounded-lg transition-colors duration-200 whitespace-nowrap cursor-pointer"
                >
                  <span>{copy.aboutSection.discoverBtn}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </motion.button>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: IMMERSIVE SCROLL-SYNCHRONIZED 3D EXPERIENCE (Matelas Plaisir) */}
      <Mattress3DExperience
        lang={lang}
        onExploreCatalog={() => onNavigate('matelas')}
      />

      {/* SECTION 4: FULL-WIDTH LIFESTYLE IMAGE TO CINEMATIC VIDEO TRANSITION */}
      <LifestyleVideoTransition lang={lang} />

      {/* SECTION 5: NOS FILIALES */}
      <NosFilialesSection lang={lang} />

      {/* SECTION 6: CONTACT SOLEMAR */}
      <ContactSection lang={lang} />
    </div>
  );
};
