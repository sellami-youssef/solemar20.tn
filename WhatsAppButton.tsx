import React from 'react';
import { SOLEMAR_CONTACT, Language } from '../data/solemarData';

interface WhatsAppButtonProps {
  lang: Language;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ lang }) => {
  const label = lang === 'ar' ? 'تواصل عبر واتساب' : 'WhatsApp SOLEMAR';

  return (
    <a
      href={SOLEMAR_CONTACT.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (${SOLEMAR_CONTACT.whatsappDisplay})`}
      title={`${label} · ${SOLEMAR_CONTACT.whatsappDisplay}`}
      className="fixed bottom-5 right-5 z-50 group flex items-center gap-2.5 rounded-full bg-[#122B5C] hover:bg-[#0B1B3B] text-white p-3.5 sm:pr-5 sm:pl-3.5 shadow-lg shadow-[#122B5C]/25 border border-white/15 transition-all duration-300 hover:scale-[1.04] animate-float-slow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D62869]"
    >
      <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#25D366] text-white shrink-0 shadow-xs">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M12.031 2C6.508 2 2.031 6.477 2.031 12C2.031 13.767 2.492 15.492 3.368 17.015L2 22L7.116 20.659C8.587 21.461 10.289 21.883 12.031 21.883C17.554 21.883 22.031 17.406 22.031 11.883C22.031 6.477 17.554 2 12.031 2ZM17.854 16.091C17.61 16.777 16.645 17.347 15.887 17.509C15.367 17.619 14.687 17.707 12.398 16.759C9.464 15.545 7.575 12.567 7.428 12.371C7.287 12.175 6.245 10.799 6.245 9.373C6.245 7.947 6.973 7.253 7.267 6.952C7.509 6.704 7.911 6.591 8.294 6.591C8.419 6.591 8.532 6.597 8.634 6.602C8.928 6.615 9.075 6.632 9.269 7.095C9.512 7.674 10.104 9.104 10.175 9.251C10.247 9.398 10.319 9.599 10.219 9.795C10.125 9.997 10.042 10.087 9.895 10.258C9.748 10.429 9.608 10.56 9.461 10.744C9.327 10.903 9.176 11.074 9.346 11.367C9.516 11.654 10.103 12.613 10.968 13.382C12.084 14.376 12.989 14.695 13.314 14.835C13.558 14.94 13.849 14.915 14.027 14.725C14.253 14.482 14.532 14.079 14.815 13.681C15.016 13.397 15.27 13.361 15.536 13.461C15.807 13.556 17.241 14.264 17.535 14.41C17.829 14.558 18.023 14.628 18.095 14.753C18.166 14.877 18.166 15.469 17.854 16.091Z" />
        </svg>
      </span>
      <div className="hidden sm:flex flex-col leading-tight">
        <span className="text-[11px] font-medium text-white/75">{label}</span>
        <span className="text-xs font-semibold tabular-nums tracking-tight">
          {SOLEMAR_CONTACT.whatsappDisplay}
        </span>
      </div>
    </a>
  );
};
