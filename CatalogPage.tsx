import React, { useState, useMemo, useEffect } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import {
  Language,
  PageRoute,
  ProductCategory,
  ProductItem,
  ProductTechnology,
  FirmnessLevel,
  SOLEMAR_PRODUCTS,
} from '../data/solemarData';
import { ScrollReveal } from '../components/ScrollReveal';

interface CatalogPageProps {
  lang: Language;
  initialRoute: PageRoute;
  onSelectProduct: (product: ProductItem) => void;
  onNavigate: (page: PageRoute) => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
  lang,
  initialRoute,
  onSelectProduct,
  onNavigate,
}) => {
  const routeToCat = (route: PageRoute): ProductCategory | 'all' => {
    if (route === 'matelas-ressorts') return 'ressorts';
    if (route === 'matelas-mousse') return 'mousse';
    if (route === 'divers') return 'divers';
    return 'all';
  };

  const [categoryFilter, setCategoryFilter] = useState<ProductCategory | 'all'>(() =>
    routeToCat(initialRoute),
  );
  const [techFilter, setTechFilter] = useState<ProductTechnology | 'all'>('all');
  const [firmnessFilter, setFirmnessFilter] = useState<FirmnessLevel | 'all'>('all');
  const [sizeFilter, setSizeFilter] = useState<'all' | '1-place' | '2-places' | 'sur-mesure'>(
    'all',
  );

  useEffect(() => {
    setCategoryFilter(routeToCat(initialRoute));
    setTechFilter('all');
    setFirmnessFilter('all');
    setSizeFilter('all');
  }, [initialRoute]);

  const filteredProducts = useMemo(() => {
    return SOLEMAR_PRODUCTS.filter((p) => {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (techFilter !== 'all' && p.technology !== techFilter) return false;
      if (firmnessFilter !== 'all' && p.firmness !== firmnessFilter) return false;
      if (sizeFilter === '1-place' && !p.sizes.some((s) => s.includes('90×190') || s.includes('80×190'))) {
        return false;
      }
      if (sizeFilter === '2-places' && !p.sizes.some((s) => s.includes('140×190') || s.includes('160×200') || s.includes('180×200'))) {
        return false;
      }
      if (sizeFilter === 'sur-mesure' && !p.sizes.some((s) => s.toLowerCase().includes('mesure'))) {
        return false;
      }
      return true;
    });
  }, [categoryFilter, techFilter, firmnessFilter, sizeFilter]);

  const pageHeader = useMemo(() => {
    if (categoryFilter === 'ressorts') {
      return {
        kicker: lang === 'ar' ? 'نوابض فولاذية معتمدة' : 'MATELAS À RESSORTS',
        title: lang === 'ar' ? 'مجموعات النوابض سوليمار' : 'Suspension Ressorts Biconiques & Ensachés',
        desc:
          lang === 'ar'
            ? 'شعبية، عروسة، أميرة أورتوبيديك، كوين، إيليفون وبليزير: دعم طبي دقيق ومتانة عالية.'
            : 'Chaâbia, Aroussa, Amira Orthopédique, Queen, Éléphant et Plaisir : du confort quotidien aux ressorts ensachés 27 cm.',
      };
    }
    if (categoryFilter === 'mousse') {
      return {
        kicker: lang === 'ar' ? 'مراتب الإسفنج' : 'MATELAS MOUSSE',
        title: lang === 'ar' ? 'مجموعة رويال فوم' : 'Gamme RoyalFoam Haute Densité',
        desc:
          lang === 'ar'
            ? 'إسفنج بولي يوريثان عالي الكثافة مصنوع بشراكة سود إنتر موس لعزل الحركة والراحة التامة.'
            : 'Mousse polyuréthane haute résilience conçue en synergie avec Sud Inter Mousse pour un accueil ergonomique silencieux.',
      };
    }
    if (categoryFilter === 'divers') {
      return {
        kicker: lang === 'ar' ? 'منتجات متنوعة' : 'DIVERS & ACCESSOIRES',
        title: lang === 'ar' ? 'الوسائد، عالم الرضع والإسفنج الخام' : 'Oreillers, Gamme Bébé & Mousses',
        desc:
          lang === 'ar'
            ? 'وسائد فندقية مريحة، مراتب مخصصة للرضع وألواح إسفنج مقصوصة حسب الطلب.'
            : 'Oreillers ergonomiques, matelas pédiatriques pour bébés et plaques ou blocs de mousse sur mesure.',
      };
    }
    return {
      kicker: lang === 'ar' ? 'كتالوج سوليمار الكامل' : 'CATALOGUE COMPLET',
      title: lang === 'ar' ? 'جميع مجموعات سوليمار تونس' : 'Toutes les collections SOLEMAR',
      desc:
        lang === 'ar'
          ? 'صناعة تونسية منذ 1993 بشهادة ISO 9001:2015 مع توصيل مجاني وضمان حتى 7 سنوات.'
          : 'Fabrication tunisienne certifiée ISO 9001:2015 à Sfax. Livraison gratuite partout en Tunisie et garantie jusqu’à 7 ans.',
    };
  }, [categoryFilter, lang]);

  return (
    <div className="bg-[#FAFBFC]">
      {/* Unified Page Hero Header */}
      <section className="bg-[#122B5C] text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-4">
          <p className="text-xs font-bold tracking-[0.22em] text-[#F9A8C9]">
            {pageHeader.kicker}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            {pageHeader.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            {pageHeader.desc}
          </p>
        </div>
      </section>

      {/* Filter Bar & Product Grid */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
          {/* Interactive Filter Controls */}
          <div className="bg-white rounded-xl border border-slate-200/90 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* Category Segmented Tabs */}
              <div className="flex flex-wrap items-center gap-1.5 bg-[#F1F4F8] p-1 rounded-lg">
                {(
                  [
                    { id: 'all', label: lang === 'ar' ? 'الكل' : 'Toutes les gammes' },
                    { id: 'ressorts', label: lang === 'ar' ? 'نوابض' : 'Matelas à ressorts' },
                    { id: 'mousse', label: lang === 'ar' ? 'إسفنج' : 'Matelas mousse' },
                    { id: 'divers', label: lang === 'ar' ? 'متنوع' : 'Divers' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategoryFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      categoryFilter === tab.id
                        ? 'bg-white text-[#122B5C] shadow-xs'
                        : 'text-slate-600 hover:text-[#122B5C]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {filteredProducts.length} {lang === 'ar' ? 'منتجات' : 'modèles affichés'}
              </span>
            </div>

            {/* Secondary Technical Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100">
              <select
                aria-label="Filtrer par technologie"
                value={techFilter}
                onChange={(e) => setTechFilter(e.target.value as ProductTechnology | 'all')}
                className="px-3.5 py-2 text-xs font-medium bg-[#FAFBFC] border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-[#122B5C]"
              >
                <option value="all">
                  {lang === 'ar' ? 'التقنية: الكل' : 'Technologie : Toutes'}
                </option>
                <option value="biconique">
                  {lang === 'ar' ? 'نوابض مخروطية مزدوجة' : 'Ressorts biconiques acier'}
                </option>
                <option value="ensaches">
                  {lang === 'ar' ? 'نوابض مغلفة' : 'Ressorts ensachés premium'}
                </option>
                <option value="polyurethane">
                  {lang === 'ar' ? 'إسفنج بولي يوريثان' : 'Mousse polyuréthane'}
                </option>
                <option value="accessoire">
                  {lang === 'ar' ? 'وسائد وألواح' : 'Oreillers & mousses brutes'}
                </option>
              </select>

              <select
                aria-label="Filtrer par fermeté"
                value={firmnessFilter}
                onChange={(e) => setFirmnessFilter(e.target.value as FirmnessLevel | 'all')}
                className="px-3.5 py-2 text-xs font-medium bg-[#FAFBFC] border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-[#122B5C]"
              >
                <option value="all">
                  {lang === 'ar' ? 'الدعم: الكل' : 'Soutien : Tous niveaux'}
                </option>
                <option value="orthopedique">
                  {lang === 'ar' ? 'دعم طبي أورتوبيديك' : 'Orthopédique'}
                </option>
                <option value="ferme">{lang === 'ar' ? 'دعم صلب معزز' : 'Ferme / Renforcé'}</option>
                <option value="equilibre">{lang === 'ar' ? 'متوازن' : 'Équilibré'}</option>
                <option value="moelleux">{lang === 'ar' ? 'مريح وناعم' : 'Accueil moelleux'}</option>
              </select>

              <select
                aria-label="Filtrer par dimension"
                value={sizeFilter}
                onChange={(e) =>
                  setSizeFilter(e.target.value as 'all' | '1-place' | '2-places' | 'sur-mesure')
                }
                className="px-3.5 py-2 text-xs font-medium bg-[#FAFBFC] border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-[#122B5C]"
              >
                <option value="all">
                  {lang === 'ar' ? 'المقاس: الكل' : 'Dimensions : Toutes'}
                </option>
                <option value="1-place">
                  {lang === 'ar' ? 'مكان واحد (90×190)' : '1 place (90×190 cm)'}
                </option>
                <option value="2-places">
                  {lang === 'ar' ? 'مكانان (140×190 / 160×200)' : '2 places (140×190 / 160×200)'}
                </option>
                <option value="sur-mesure">
                  {lang === 'ar' ? 'حسب المقاس المطلوب' : 'Sur-mesure'}
                </option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-3">
              <p className="text-base font-semibold text-[#122B5C]">
                {lang === 'ar'
                  ? 'لا توجد منتجات مطابقة لهذه الفلاتر.'
                  : 'Aucun modèle ne correspond à cette combinaison de filtres.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter('all');
                  setTechFilter('all');
                  setFirmnessFilter('all');
                  setSizeFilter('all');
                }}
                className="px-5 py-2 text-xs font-semibold text-white bg-[#122B5C] rounded-lg cursor-pointer"
              >
                {lang === 'ar' ? 'إعادة ضبط الفلاتر' : 'Réinitialiser les filtres'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProducts.map((product, idx) => (
                <ScrollReveal key={product.id} delay={(idx % 3) * 0.06}>
                  <article className="group flex flex-col h-full bg-white rounded-2xl border border-slate-200/90 overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#122B5C]/8">
                    <div className="aspect-[4/3] w-full bg-[#F1F4F8] overflow-hidden">
                      <img
                        src={product.image}
                        alt={lang === 'ar' ? product.nameAr : product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-col flex-1 justify-between p-6 space-y-5">
                      <div className="space-y-2.5">
                        {/* Unboxed Clean Metadata */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-[#D62869]">
                            {lang === 'ar' ? product.categoryLabelAr : product.categoryLabel}
                          </span>
                          {product.heightCm && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">{product.heightCm} cm</span>
                            </>
                          )}
                          {product.warrantyYears && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">
                                {lang === 'ar'
                                  ? `ضمان ${product.warrantyYears} سنوات`
                                  : `Garantie ${product.warrantyYears} ans`}
                              </span>
                            </>
                          )}
                        </div>

                        <h2 className="font-display text-2xl font-semibold text-[#122B5C]">
                          {lang === 'ar' ? product.nameAr : product.name}
                        </h2>

                        <p className="text-xs font-medium text-slate-500">
                          {lang === 'ar' ? product.technologyLabelAr : product.technologyLabel}
                          {' · '}
                          {lang === 'ar' ? product.firmnessLabelAr : product.firmnessLabel}
                        </p>

                        <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                          {lang === 'ar' ? product.summaryAr : product.summary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#122B5C] hover:bg-[#D62869] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span>{lang === 'ar' ? 'اكتشف التفاصيل' : 'Découvrir'}</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>

                        {product.antiMite && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                            <ShieldCheck className="w-3.5 h-3.5 text-[#122B5C]" aria-hidden="true" />
                            <span>{lang === 'ar' ? 'مضاد للعث' : 'Anti-acariens'}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          )}

          {/* Custom Sizing Callout */}
          <div className="bg-[#122B5C] text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] text-[#F9A8C9]">
                {lang === 'ar' ? 'تصنيع حسب الطلب' : 'FABRICATION SUR-MESURE'}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold">
                {lang === 'ar'
                  ? 'هل تحتاجون إلى مقاسات خاصة أو تجهيز فندقي؟'
                  : 'Besoin d’une dimension spécifique ou d’un lot hôtelier ?'}
              </h3>
              <p className="text-sm text-slate-300">
                {lang === 'ar'
                  ? 'تنتج مصانعنا في صفاقس جميع المقاسات القياسية والخاصة مع التوصيل المجاني في كامل تونس.'
                  : 'Nos ateliers de Sfax réalisent toutes les dimensions spéciales avec livraison gratuite partout en Tunisie.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 text-xs font-semibold bg-[#D62869] hover:bg-[#b91e57] text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {lang === 'ar' ? 'طلب عرض سعر خاص' : 'Demander un devis sur-mesure'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
