import React from 'react';

interface SolemarLogoProps {
  className?: string;
  inverted?: boolean;
  compact?: boolean;
}

/**
 * Official SOLEMAR Tunisie Brand Logo
 * Uses the exact unmodified company logo asset (/assets/aistudio/image_1461786a.png).
 */
export const SolemarLogo: React.FC<SolemarLogoProps> = ({
  className = '',
  compact = false,
}) => {
  if (compact) {
    return (
      <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
        <img
          src="/assets/aistudio/image_1461786a.png"
          alt="SOLEMAR — Votre expert du matelas"
          referrerPolicy="no-referrer"
          className="w-11 h-11 rounded-md object-cover shrink-0 shadow-xs"
        />
        <span className="font-display text-xl font-bold tracking-[0.04em] text-[#E1007A] whitespace-nowrap">
          SOLEMAR
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center justify-center select-none ${className}`}>
      <img
        src="/assets/aistudio/image_1461786a.png"
        alt="SOLEMAR — Votre expert du matelas"
        referrerPolicy="no-referrer"
        className="w-28 h-28 rounded-xl object-cover shadow-sm"
      />
    </div>
  );
};

/**
 * Official Subsidiary Logos extracted directly from the provided NOS FILIALES reference
 */
export const SubsidiaryLogo: React.FC<{ id: 'sim' | 'isd' | 'benayed' }> = ({ id }) => {
  const map: Record<'sim' | 'isd' | 'benayed', { src: string; alt: string }> = {
    sim: {
      src: '/assets/aistudio/logo_sim.png',
      alt: 'SIM — Société Sud Intermousse',
    },
    isd: {
      src: '/assets/aistudio/logo_isd.png',
      alt: 'ISD — Intermousse Solemar Distribution',
    },
    benayed: {
      src: '/assets/aistudio/logo_benayed.png',
      alt: 'BEN AYED GROUP',
    },
  };

  const item = map[id];

  return (
    <img
      src={item.src}
      alt={item.alt}
      referrerPolicy="no-referrer"
      className="max-h-24 w-auto object-contain mx-auto select-none"
    />
  );
};
