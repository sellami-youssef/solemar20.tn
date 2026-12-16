/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { Language, PageRoute, ProductItem } from './data/solemarData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ProductDetailModal } from './components/ProductDetailModal';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { AboutPage } from './pages/AboutPage';
import { HospitalityPage } from './pages/HospitalityPage';
import { StoresPage } from './pages/StoresPage';
import { ContactPage } from './pages/ContactPage';

const ROUTE_TO_PATH: Record<PageRoute, string> = {
  accueil: '/',
  matelas: '/matelas',
  'matelas-ressorts': '/matelas-ressorts',
  'matelas-mousse': '/matelas-mousse',
  divers: '/divers',
  'a-propos': '/a-propos',
  hotellerie: '/hotellerie',
  'points-de-vente': '/points-de-vente',
  contact: '/contact',
};

function pathToRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const entry = (Object.entries(ROUTE_TO_PATH) as [PageRoute, string][]).find(
    ([, path]) => path === clean,
  );
  return entry ? entry[0] : 'accueil';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    pathToRoute(window.location.pathname),
  );
  const [lang, setLang] = useState<Language>('fr');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(pathToRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = useCallback((page: PageRoute) => {
    setCurrentPage(page);
    const targetPath = ROUTE_TO_PATH[page] || '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const isCatalogRoute =
    currentPage === 'matelas' ||
    currentPage === 'matelas-ressorts' ||
    currentPage === 'matelas-mousse' ||
    currentPage === 'divers';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFC] text-[#0F172A]">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        lang={lang}
        onToggleLang={setLang}
      />

      <main className="flex-1">
        {currentPage === 'accueil' && (
          <HomePage
            lang={lang}
            onToggleLang={setLang}
            onNavigate={handleNavigate}
          />
        )}

        {isCatalogRoute && (
          <CatalogPage
            lang={lang}
            initialRoute={currentPage}
            onSelectProduct={setSelectedProduct}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'a-propos' && (
          <AboutPage lang={lang} onNavigate={handleNavigate} />
        )}

        {currentPage === 'hotellerie' && (
          <HospitalityPage lang={lang} onNavigate={handleNavigate} />
        )}

        {currentPage === 'points-de-vente' && (
          <StoresPage lang={lang} onNavigate={handleNavigate} />
        )}

        {currentPage === 'contact' && <ContactPage lang={lang} />}
      </main>

      <Footer
        lang={lang}
        onToggleLang={setLang}
        onNavigate={handleNavigate}
      />

      <WhatsAppButton lang={lang} />

      <ProductDetailModal
        product={selectedProduct}
        lang={lang}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={() => handleNavigate('contact')}
      />
    </div>
  );
}
