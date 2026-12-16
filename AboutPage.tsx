import React from 'react';
import { Award, Building2, ShieldCheck, ArrowRight } from 'lucide-react';
import { SOLEMAR_MEDIA } from '../assets/media';
import { Language, PageRoute } from '../data/solemarData';
import { ScrollReveal } from '../components/ScrollReveal';
import { NosFilialesSection } from '../components/NosFilialesSection';

interface AboutPageProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ lang, onNavigate }) => {
  const milestones =
    lang === 'ar'
      ? [
          {
            year: '1990',
            title: 'تأسيس سود إنتر موس (SIM)',
            desc: 'إطلاق نشاط صناعة إسفنج البولي يوريثان بصفاقس لتأمين مادة أولية عالية الجودة.',
          },
          {
            year: '1993',
            title: 'تأسيس سوليمار تونس (SIM Solemar)',
            desc: 'أسسها السيد منجي بن عياد برأسمال قدره 90,000 دينار تونسي للتخصص في مراتب النوابض.',
          },
          {
            year: '1997',
            title: 'إنشاء شبكة التوزيع ISD',
            desc: 'توسيع الحضور الوطني عبر أكثر من 20 نقطة بيع وتوزيع في كامل الجمهورية التونسية.',
          },
          {
            year: '2026',
            title: 'ريادة صناعية وشهادة ISO 9001:2015',
            desc: 'رأسمال يبلغ 2,500,000 دينار وفريق يضم بين 51 و200 خبير ضمن مجموعة بن عياد.',
          },
        ]
      : [
          {
            year: '1990',
            title: 'Création de Sud Inter Mousse (SIM)',
            desc: 'Lancement de la fabrication de mousse polyuréthane à Sfax, pilier technique du groupe.',
          },
          {
            year: '1993',
            title: 'Fondation de SOLEMAR Tunisie',
            desc: 'Créée à Sfax par M. Mongi Ben Ayed avec un capital initial de 90 000 TND (Société Lamia de Matelas à Ressorts).',
          },
          {
            year: '1997',
            title: 'Déploiement d’ISD Distribution',
            desc: 'Structuration du réseau commercial Intermousse Solemar Distribution comptant aujourd’hui ~20 points de vente en Tunisie.',
          },
          {
            year: '2026',
            title: 'Excellence ISO 9001:2015 & Groupe Ben Ayed',
            desc: 'Un capital porté à 2 500 000 TND, entre 51 et 200 collaborateurs chez SOLEMAR au sein d’un groupe de +200 professionnels.',
          },
        ];

  return (
    <div className="bg-[#FAFBFC]">
      {/* Consistent Navy Hero Banner */}
      <section className="bg-[#122B5C] text-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-4">
          <p className="text-xs font-bold tracking-[0.22em] text-[#F9A8C9]">
            {lang === 'ar' ? 'منذ 1993 · صفاقس، تونس' : 'DEPUIS 1993 · SFAX, TUNISIE'}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            {lang === 'ar'
              ? 'À PROPOS – سوليمار، أكثر من 30 عاماً من الإتقان الصناعي'
              : 'À PROPOS – SOLEMAR, l’héritage tunisien de la literie depuis 1993'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            {lang === 'ar'
              ? 'عضو مجموعة بن عياد وشريك موثوق للعائلات والفنادق في كامل تونس بشهادة الجودة العالمية ISO 9001:2015.'
              : 'Filiale industrielle du Groupe Ben Ayed, certifiée ISO 9001:2015, conjuguant savoir-faire artisanal et ingénierie du sommeil.'}
          </p>
        </div>
      </section>

      {/* Main Editorial Story */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <ScrollReveal direction="left" className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-[#F1F4F8]">
              <img
                src={SOLEMAR_MEDIA.aboutFactory}
                alt="Unité de production SOLEMAR Sfax"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" className="lg:col-span-6 space-y-6">
            <p className="text-xs font-bold tracking-[0.2em] text-[#D62869]">
              {lang === 'ar' ? 'رؤيتنا ومسيرتنا' : 'NOTRE HISTOIRE'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#122B5C]">
              {lang === 'ar'
                ? 'من مصنع بصفاقس إلى علامة وطنية مرجعية'
                : 'D’un atelier sfaxien à une référence nationale de la literie'}
            </h2>
            <p className="text-base text-slate-700 leading-relaxed">
              {lang === 'ar'
                ? 'تأسست سوليمار سنة 1993 بجهة صفاقس على يد السيد منجي بن عياد. تتخصص الشركة في صناعة المراتب ذات النوابض، وتمتد مجموعة إنتاجها على عدة مقاسات وخيارات: شعبية، عروسة، أميرة أورتوبيديك، إيليفون، رويال فوم وبليزير.'
                : 'Solemar a été créée en 1993 dans la région de Sfax par M. Mongi Ben Ayed. Spécialisée dans la fabrication de matelas à ressorts, l’entreprise déploie aujourd’hui un catalogue complet — Chaâbia, Aroussa, Amira orthopédique, Queen, Éléphant, RoyalFoam et Plaisir — conçu pour les ménages tunisiens comme pour les grands complexes hôteliers.'}
            </p>

            {/* Key Quantitative Figures (Tabular Numerals) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
              <div>
                <p className="font-display text-3xl font-bold text-[#D62869] tabular-nums">+30</p>
                <p className="text-xs text-slate-500">
                  {lang === 'ar' ? 'سنة خبرة' : "ans d'expertise"}
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-[#122B5C] tabular-nums">2,5M</p>
                <p className="text-xs text-slate-500">
                  {lang === 'ar' ? 'دينار رأس المال' : 'TND de capital'}
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-[#122B5C] tabular-nums">~20</p>
                <p className="text-xs text-slate-500">
                  {lang === 'ar' ? 'نقطة بيع ISD' : 'points de vente ISD'}
                </p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-[#122B5C] tabular-nums">200+</p>
                <p className="text-xs text-slate-500">
                  {lang === 'ar' ? 'موظف بالمجموعة' : 'pros Groupe Ben Ayed'}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Quality & Craftsmanship Pillars */}
      <section className="py-16 sm:py-20 bg-[#F1F4F8] border-y border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            <ScrollReveal className="bg-white rounded-xl border border-slate-200 p-7 space-y-3">
              <Award className="w-6 h-6 text-[#D62869]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-semibold text-[#122B5C]">
                {lang === 'ar' ? 'شهادة ISO 9001:2015' : 'Certification ISO 9001:2015'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'ar'
                  ? 'مراقبة صارمة للجودة في كل مرحلة من تصنيع النوابض وخياطة الأقمشة.'
                  : 'Système de management de la qualité certifié assurant une régularité industrielle à chaque matelas sorti d’usine.'}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="bg-white rounded-xl border border-slate-200 p-7 space-y-3">
              <ShieldCheck className="w-6 h-6 text-[#D62869]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-semibold text-[#122B5C]">
                {lang === 'ar' ? 'وجهان للصيف والشتاء وحماية صحية' : 'Double face & Hygiène certifiée'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'ar'
                  ? 'وجه شتوي بالصوف ووجه صيفي بالقطن مع معالجة مضادة للعث والبكتيريا.'
                  : 'Face hiver en laine chaleureuse, face été en ouate respirante, avec traitements anti-acariens et antibactériens.'}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.16} className="bg-white rounded-xl border border-slate-200 p-7 space-y-3">
              <Building2 className="w-6 h-6 text-[#D62869]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-semibold text-[#122B5C]">
                {lang === 'ar' ? 'تكامل مجموعة بن عياد' : 'Synergie Groupe Ben Ayed'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'ar'
                  ? 'تكامل صناعي وتجاري مباشر مع سود إنتر موس (SIM) وشبكة التوزيع ISD.'
                  : 'Maîtrise complète de la chaîne : mousse Sud Inter Mousse, fabrication SOLEMAR et distribution nationale ISD.'}
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-8">
          <ScrollReveal className="mb-12">
            <p className="text-xs font-bold tracking-[0.2em] text-[#D62869] mb-2">
              {lang === 'ar' ? 'محطات رئيسية' : 'JALONS CLÉS'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#122B5C]">
              {lang === 'ar' ? 'تطور سوليمار ومجموعة بن عياد' : 'L’évolution d’un fleuron industriel'}
            </h2>
          </ScrollReveal>

          <div className="space-y-6">
            {milestones.map((m, idx) => (
              <ScrollReveal key={m.year} delay={idx * 0.06}>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-8 pb-6 border-b border-slate-200">
                  <span className="font-mono text-xl font-bold text-[#D62869] tabular-nums shrink-0 w-20">
                    {m.year}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-[#122B5C]">{m.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onNavigate('matelas')}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold text-white bg-[#122B5C] hover:bg-[#D62869] rounded-lg transition-colors cursor-pointer"
            >
              <span>{lang === 'ar' ? 'استكشاف الكتالوج' : 'Découvrir nos matelas'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <NosFilialesSection lang={lang} />
    </div>
  );
};
