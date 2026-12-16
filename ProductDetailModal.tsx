import React, { useState, useEffect } from 'react';
import { X, Check, MessageCircle } from 'lucide-react';
import { Language, ProductItem, SOLEMAR_CONTACT } from '../data/solemarData';

interface ProductDetailModalProps {
  product: ProductItem | null;
  lang: Language;
  onClose: () => void;
  onRequestQuote: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  lang,
  onClose,
  onRequestQuote,
}) => {
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedFinish, setSelectedFinish] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || '');
      const finishes = lang === 'ar' ? product.finishesAr : product.finishes;
      setSelectedFinish(finishes?.[0] || '');
    }
  }, [product, lang]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const title = lang === 'ar' ? product.nameAr : product.name;
  const category = lang === 'ar' ? product.categoryLabelAr : product.categoryLabel;
  const tech = lang === 'ar' ? product.technologyLabelAr : product.technologyLabel;
  const summary = lang === 'ar' ? product.summaryAr : product.summary;
  const specs = lang === 'ar' ? product.specsAr : product.specs;
  const finishes = lang === 'ar' ? product.finishesAr : product.finishes;

  const whatsappText = encodeURIComponent(
    `Bonjour SOLEMAR, je souhaite obtenir des informations / un devis pour le modèle ${product.name} (${selectedSize}${selectedFinish ? `, finition ${selectedFinish}` : ''}).`,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B1B3B]/65"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 border border-slate-200 flex items-center justify-center text-slate-700 hover:text-[#122B5C] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Product Image */}
        <div className="md:w-1/2 bg-[#F1F4F8] flex items-center justify-center min-h-[260px]">
          <img
            src={product.image}
            alt={title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Contiguous Purchase & Specification Module */}
        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto space-y-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#D62869]">
              <span>{category}</span>
              <span aria-hidden="true">·</span>
              <span>{tech}</span>
            </div>
            <h2
              id="pdp-modal-title"
              className="font-display text-3xl font-semibold text-[#122B5C]"
            >
              {title}
            </h2>
            {(product.heightCm || product.warrantyYears) && (
              <p className="text-xs font-mono text-slate-500 tabular-nums">
                {product.heightCm ? `Épaisseur ${product.heightCm} cm` : ''}
                {product.heightCm && product.warrantyYears ? ' · ' : ''}
                {product.warrantyYears ? `Garantie ${product.warrantyYears} ans` : ''}
              </p>
            )}
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">{summary}</p>

          {/* Size Selector */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-700">
              {lang === 'ar' ? 'اختر المقاس' : 'Dimensions disponibles'}
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors tabular-nums cursor-pointer ${
                    selectedSize === size
                      ? 'bg-[#122B5C] text-white border-[#122B5C]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#122B5C]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Finishes Selector if applicable */}
          {finishes && finishes.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-700">
                {lang === 'ar' ? 'التشطيب' : 'Finition'}
              </p>
              <div className="flex flex-wrap gap-2">
                {finishes.map((fin) => (
                  <button
                    key={fin}
                    type="button"
                    onClick={() => setSelectedFinish(fin)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                      selectedFinish === fin
                        ? 'bg-[#D62869] text-white border-[#D62869]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-[#D62869]'
                    }`}
                  >
                    {fin}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Technical Specs */}
          <ul className="space-y-2 pt-2 border-t border-slate-100">
            {specs.map((s) => (
              <li key={s} className="flex items-start gap-2 text-xs text-slate-600">
                <Check className="w-4 h-4 text-[#D62869] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{s}</span>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="pt-3 flex flex-col sm:flex-row gap-3">
            <a
              href={`${SOLEMAR_CONTACT.whatsappUrl}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#122B5C] hover:bg-[#0B1B3B] rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'ar' ? 'طلب عبر واتساب' : 'Commander via WhatsApp'}
              </span>
            </a>

            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestQuote();
              }}
              className="px-5 py-3 text-xs font-semibold text-[#122B5C] border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
            >
              {lang === 'ar' ? 'طلب عرض سعر' : 'Demander un devis'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
