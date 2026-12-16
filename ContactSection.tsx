import React, { useState } from 'react';
import { MapPin, Phone, Printer, Mail, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { Language, SOLEMAR_CONTACT, UI_COPY } from '../data/solemarData';
import { ScrollReveal } from './ScrollReveal';

interface ContactSectionProps {
  lang: Language;
  compactHeader?: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  compactHeader = false,
}) => {
  const copy = UI_COPY[lang].contact;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState<'household' | 'hotel' | 'retail'>('household');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg(
        lang === 'ar'
          ? 'يرجى ملء الاسم ورقم الهاتف والبريد الإلكتروني.'
          : 'Veuillez renseigner votre nom, téléphone et adresse email.',
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg(
        lang === 'ar'
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Veuillez saisir une adresse email valide.',
      );
      return;
    }
    setSubmitted(true);
  };

  return (
    <section
      id="contact-section"
      aria-labelledby="solemar-contact-heading"
      className="py-20 sm:py-24 bg-[#F1F4F8] border-t border-slate-200/80"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {!compactHeader && (
          <ScrollReveal className="max-w-2xl mb-14 space-y-3">
            <p className="text-xs font-bold tracking-[0.2em] text-[#D62869]">
              SOLEMAR TUNISIE
            </p>
            <h2
              id="solemar-contact-heading"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#122B5C] tracking-tight"
            >
              {copy.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">{copy.subtitle}</p>
          </ScrollReveal>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Official Contact Cards */}
          <ScrollReveal className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-xl border border-slate-200/90 p-7 space-y-6">
              <div>
                <h3 className="text-xs font-bold tracking-wider text-[#D62869] mb-2">
                  {copy.addressLabel}
                </h3>
                <a
                  href={SOLEMAR_CONTACT.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-slate-800 hover:text-[#122B5C] transition-colors"
                >
                  <MapPin className="w-5 h-5 text-[#122B5C] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-relaxed">
                      {lang === 'ar' ? SOLEMAR_CONTACT.addressAr : SOLEMAR_CONTACT.address}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D62869]">
                      <span>{copy.directions}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </div>

              <div className="pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-1.5">
                    {copy.phoneLabel}
                  </p>
                  <a
                    href={SOLEMAR_CONTACT.phoneHref}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#122B5C] hover:text-[#D62869] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#D62869]" aria-hidden="true" />
                    <span dir="ltr">{SOLEMAR_CONTACT.phone}</span>
                  </a>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-1.5">
                    {copy.faxLabel}
                  </p>
                  <p className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 tabular-nums">
                    <Printer className="w-4 h-4 text-slate-400" aria-hidden="true" />
                    <span dir="ltr">{SOLEMAR_CONTACT.fax}</span>
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-500 mb-1.5">
                  {copy.emailLabel}
                </p>
                <a
                  href={SOLEMAR_CONTACT.emailHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#122B5C] hover:text-[#D62869] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#D62869]" aria-hidden="true" />
                  <span>{SOLEMAR_CONTACT.email}</span>
                </a>
              </div>
            </div>

            {/* Tunis / La Soukra Branch Card */}
            <div className="bg-white rounded-xl border border-slate-200/90 p-6 space-y-3">
              <p className="text-xs font-bold tracking-wider text-[#122B5C]">
                {copy.tunisLabel}
              </p>
              <a
                href={SOLEMAR_CONTACT.tunisBranch.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-sm text-slate-700 hover:text-[#122B5C] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#D62869] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {lang === 'ar'
                    ? SOLEMAR_CONTACT.tunisBranch.addressAr
                    : SOLEMAR_CONTACT.tunisBranch.address}
                </span>
              </a>
              <a
                href={SOLEMAR_CONTACT.tunisBranch.phoneHref}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#122B5C] hover:text-[#D62869] tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#D62869]" aria-hidden="true" />
                <span dir="ltr">{SOLEMAR_CONTACT.tunisBranch.phones}</span>
              </a>
            </div>
          </ScrollReveal>

          {/* Right: Interactive Quote / Contact Form */}
          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <div className="bg-white rounded-xl border border-slate-200/90 p-7 sm:p-9">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#F9EBF0] text-[#D62869] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#122B5C]">
                    {copy.successTitle}
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    {copy.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-2 px-5 py-2.5 text-xs font-semibold text-[#122B5C] border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
                  >
                    {lang === 'ar' ? 'إرسال طلب آخر' : 'Envoyer un autre message'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h3 className="font-display text-2xl font-semibold text-[#122B5C]">
                    {copy.formTitle}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {copy.namePlaceholder}
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={copy.namePlaceholder}
                        className="w-full px-4 py-2.5 text-sm bg-[#FAFBFC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#122B5C]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {copy.phonePlaceholder}
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+216 ..."
                        className="w-full px-4 py-2.5 text-sm bg-[#FAFBFC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#122B5C]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {copy.emailPlaceholder}
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nom@exemple.tn"
                        className="w-full px-4 py-2.5 text-sm bg-[#FAFBFC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#122B5C]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {copy.typeLabel}
                      </label>
                      <select
                        value={inquiryType}
                        onChange={(e) =>
                          setInquiryType(e.target.value as 'household' | 'hotel' | 'retail')
                        }
                        className="w-full px-4 py-2.5 text-sm bg-[#FAFBFC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#122B5C]"
                      >
                        <option value="household">{copy.typeHousehold}</option>
                        <option value="hotel">{copy.typeHotel}</option>
                        <option value="retail">{copy.typeRetail}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={copy.messagePlaceholder}
                      className="w-full px-4 py-2.5 text-sm bg-[#FAFBFC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#122B5C] resize-y"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-medium text-[#D62869]" role="alert">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="px-6 py-3 text-sm font-semibold text-white bg-[#122B5C] hover:bg-[#0B1B3B] rounded-lg transition-colors cursor-pointer"
                    >
                      {copy.submitBtn}
                    </button>

                    <a
                      href={SOLEMAR_CONTACT.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#D62869] hover:underline"
                    >
                      {lang === 'ar'
                        ? 'أو تواصل مباشرة عبر واتساب'
                        : 'Ou commande rapide via WhatsApp →'}
                    </a>
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
