import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Clean, zero-bounce editorial entrance aligned with crisp 200ms architectural settle curves.
 */
export function RevealBlock({ children, delay = 0, className = '' }: RevealBlockProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.38,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface CountUpMetricProps {
  target: number;
  suffix: string;
  finalDisplay: string;
  className?: string;
}

export function CountUpMetric({ target, suffix, finalDisplay, className = '' }: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<string>(finalDisplay);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!isInView || prefersReducedMotion || hasAnimatedRef.current) {
      if (prefersReducedMotion) {
        setDisplayValue(finalDisplay);
      }
      return;
    }

    hasAnimatedRef.current = true;
    const duration = 900;
    const startTime = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      if (progress < 1) {
        setDisplayValue(`${current}${suffix}`);
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(finalDisplay);
      }
    };

    setDisplayValue(`0${suffix}`);
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [isInView, prefersReducedMotion, target, suffix, finalDisplay]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {displayValue}
    </span>
  );
}
