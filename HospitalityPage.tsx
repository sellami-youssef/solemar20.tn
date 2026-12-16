import React from 'react';
import { Building, Ruler, Truck, Check } from 'lucide-react';
import { SOLEMAR_MEDIA } from '../assets/media';
import { Language, PageRoute } from '../data/solemarData';
import { ScrollReveal } from '../components/ScrollReveal';
import { ContactSection } from '../components/ContactSection';

interface HospitalityPageProps {
  lang: Language;
  onNavigate: (page: PageRoute) => void;
}

export const HospitalityPage: React.FC<HospitalityPageProps> = ({ lang, onNavigate }) => {
  const b2bBenefits =
    lang === 'ar'
      ? [
          'مراتب بسمك 23 إلى 27 سم مصممة للاستعمال الفندقي المكثف (Plaisir, Éléphant, Amira)',
          'أقمشة جاكار معالجة مضادة للحساسية والعث والبكتيريا',
          'تصنيع مقاسات خاصة للغرف الفندقية والأجنحة والمنشآت السياحية',
          'أسعار تفاضلية للطلبات بالجملة وتوصيل مبرمج في كامل ولايات تونس',
        ]
      : [
          'Gammes dédiées à l’usage hôtelier intensif (Plaisir 27 cm, Éléphant 25 cm, Amira 23 cm)',
          'Coutils traités anti-acariens, antibactériens et haute résistance mécanique',
          'Fabrication sur-mesure pour chambres, suites, résidences et cliniques',
          'Tarification B2B dégressive et logistique assurée partout en Tunisie via ISD',
        ];

  return (
    <div className="bg-[#FAFBFC]">
      <section className="bg-[#122B5C] text-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-4">
          <p className="text-xs font-bold tracking-[0.22em] text-[#F9A8C9]">
            {lang === 'ar' ? 'حلول الفنادق والشركات B2B' : 'SOLUTIONS B2B & HÔTELLERIE'}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            {lang === 'ar'
              ? 'شريك الفنادق والمنشآت السياحية والموزعين في تونس'
              : 'Partenaire des hôtels, résidences et grands distributeurs'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            {lang === 'ar'
              ? 'قدرة إنتاجية صناعية بصفاقس وشبكة توزيع وطنية لتجهيز المؤسسات السياحية والمحلات التجارية بأفضل معايير ISO 9001:2015.'
              : 'Une capacité de production industrielle à Sfax certifiée ISO 9001:2015 pour équiper durablement l’hôtellerie tunisienne et les réseaux de distribution.'}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <ScrollReveal className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#122B5C]">
              {lang === 'ar'
                ? 'راحة فندقية تضمن رضا نزلائكم'
                : 'Un sommeil mémorable pour vos hôtes, une fiabilité totale pour vos équipes'}
            </h2>
            <ul className="space-y-3.5">
              {b2bBenefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="w-6 h-6 rounded-full bg-[#F9EBF0] text-[#D62869] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('matelas-ressorts')}
                className="px-6 py-3 text-xs font-semibold text-white bg-[#122B5C] hover:bg-[#0B1B3B] rounded-lg transition-colors cursor-pointer"
              >
                {lang === 'ar' ? 'عرض موديلات النوابض' : 'Voir les gammes hôtelières'}
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-[#F1F4F8]">
              <img
                src={SOLEMAR_MEDIA.heroShowroom}
                alt="Literie hôtelière SOLEMAR"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </ScrollReveal>
        </div>

        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#FAFBFC] rounded-xl border border-slate-200 p-6 space-y-2.5">
            <Building className="w-5 h-5 text-[#D62869]" aria-hidden="true" />
            <h3 className="text-base font-semibold text-[#122B5C]">
              {lang === 'ar' ? 'تجهيز الفنادق والمنتجعات' : 'Hôtels & Resorts'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === 'ar'
                ? 'تصنيع مستمر وفق الطلب لتجديد الغرف أو تجهيز المشاريع الجديدة.'
                : 'Approvisionnement programmé pour rénovations ou ouvertures d’établissements.'}
            </p>
          </div>
          <div className="bg-[#FAFBFC] rounded-xl border border-slate-200 p-6 space-y-2.5">
            <Ruler className="w-5 h-5 text-[#D62869]" aria-hidden="true" />
            <h3 className="text-base font-semibold text-[#122B5C]">
              {lang === 'ar' ? 'مقاسات مخصصة 100%' : 'Dimensions Sur-Mesure'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === 'ar'
                ? 'تكييف الطول والعرض والسمك حسب مواصفات كل مشروع.'
                : 'Adaptation exacte des longueurs, largeurs et épaisseurs selon votre cahier des charges.'}
            </p>
          </div>
          <div className="bg-[#FAFBFC] rounded-xl border border-slate-200 p-6 space-y-2.5">
            <Truck className="w-5 h-5 text-[#D62869]" aria-hidden="true" />
            <h3 className="text-base font-semibold text-[#122B5C]">
              {lang === 'ar' ? 'شبكة توزيع وطنية' : 'Logistique Nationale'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === 'ar'
                ? 'تغطية شاملة من صفاقس وتونس الكبرى إلى كافة ولايات الجمهورية.'
                : 'Livraison directe depuis Sfax et notre plateforme Tunis / La Soukra.'}
            </p>
          </div>
        </div>
      </section>

      <ContactSection lang={lang} />
    </div>
  );
};
