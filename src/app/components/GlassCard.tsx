import { motion } from "motion/react";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}

export function GlassCard({ children, className = "", hover = false, delay = 0 }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { scale: 1.02, y: -5 } : {}}
      className={`
        backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl
        shadow-2xl shadow-purple-500/10
        ${hover ? 'cursor-pointer transition-shadow hover:shadow-purple-500/30' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
