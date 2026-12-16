import React from 'react';
import { motion, type Variants } from 'motion/react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'scale' | 'none';
}

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) => {
  const initialState =
    direction === 'up'
      ? { opacity: 0, y: 28, x: 0, scale: 1 }
      : direction === 'left'
        ? { opacity: 0, x: -32, y: 0, scale: 1 }
        : direction === 'right'
          ? { opacity: 0, x: 32, y: 0, scale: 1 }
          : direction === 'scale'
            ? { opacity: 0, scale: 0.94, x: 0, y: 14 }
            : { opacity: 0, x: 0, y: 0, scale: 1 };

  return (
    <motion.div
      initial={initialState}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.72,
        delay,
        ease: EASE_CURVE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.06,
    },
  },
};

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.68,
      ease: EASE_CURVE,
    },
  },
};

export const StaggerRevealGroup: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <motion.div
    variants={staggerContainerVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.12 }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerRevealItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <motion.div variants={staggerItemVariants} className={className}>
    {children}
  </motion.div>
);
