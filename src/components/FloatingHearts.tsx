import React, { useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface HeartParticle {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export const FloatingHearts: React.FC = () => {
  const [hearts, setHearts] = useState<HeartParticle[]>([]);

  useEffect(() => {
    const generated: HeartParticle[] = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage x
      size: Math.random() * 16 + 10, // size 10px to 26px
      duration: Math.random() * 8 + 10, // 10s to 18s
      delay: Math.random() * 5,
      opacity: Math.random() * 0.35 + 0.1,
    }));
    setHearts(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          initial={{ y: '105vh', opacity: 0, x: `${h.x}vw`, rotate: 0 }}
          animate={{
            y: '-10vh',
            opacity: [0, h.opacity, h.opacity, 0],
            rotate: [0, 15, -15, 0],
            x: [`${h.x}vw`, `${h.x + (Math.random() * 6 - 3)}vw`],
          }}
          transition={{
            duration: h.duration,
            repeat: Infinity,
            delay: h.delay,
            ease: 'linear',
          }}
          className="absolute"
        >
          {h.id % 4 === 0 ? (
            <Sparkles style={{ width: h.size, height: h.size }} className="text-[#F4A261]/40" />
          ) : (
            <Heart
              style={{ width: h.size, height: h.size }}
              className="fill-[#D4A373]/30 text-[#D4A373]/40"
            />
          )}
        </motion.div>
      ))}
    </div>
  );
};

