import { motion } from 'motion/react';

export function BackgroundEffect() {
  const circles = Array.from({ length: 5 }, (_, i) => i);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {circles.map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full mix-blend-multiply filter blur-3xl opacity-30 dark:opacity-10"
          style={{
            background: i % 3 === 0 
              ? 'radial-gradient(circle, #3b82f6 0%, transparent 70%)'
              : i % 3 === 1
              ? 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)'
              : 'radial-gradient(circle, #ec4899 0%, transparent 70%)',
            width: `${300 + i * 100}px`,
            height: `${300 + i * 100}px`,
            left: `${i * 20}%`,
            top: `${i * 15}%`,
          }}
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20 + i * 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}