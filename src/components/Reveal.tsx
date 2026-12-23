import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || isVisible) return;
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    let observer: IntersectionObserver | null = null;

    const cleanup = () => {
      observer?.disconnect();
      observer = null;
      window.removeEventListener('scroll', handleScroll);
    };

    const revealIfReached = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 80) {
        setIsVisible(true);
        cleanup();
        return true;
      }
      return false;
    };

    const handleScroll = () => {
      revealIfReached();
    };

    if (revealIfReached()) return;

    observer = new IntersectionObserver(
      (entries) => {
        if (
          entries.some(
            (entry) =>
              entry.isIntersecting ||
              entry.boundingClientRect.top < window.innerHeight + 80
          )
        ) {
          setIsVisible(true);
          cleanup();
        }
      },
      { threshold: 0, rootMargin: '0px 0px 80px 0px' }
    );

    observer.observe(el);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return cleanup;
  }, [shouldReduceMotion, isVisible]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      transition={{ duration: 0.42, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
