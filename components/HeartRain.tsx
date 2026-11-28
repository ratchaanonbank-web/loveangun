"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface RainDrop {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  rotate: number;
}

export default function HeartRain() {
  const drops = useMemo<RainDrop[]>(() => {
    return Array.from({ length: 48 }, (_, i) => ({
      id: i,
      left: ((i * 29 + (i % 7) * 9) % 94) + 2,
      size: 22 + ((i * 7) % 24),
      delay: ((i * 37) % 65) / 100,
      duration: 1.05 + ((i * 19) % 65) / 100,
      drift: ((i % 2 === 0 ? 1 : -1) * (10 + ((i * 11) % 28))),
      rotate: (i % 2 === 0 ? 1 : -1) * (15 + ((i * 13) % 30)),
    }));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden select-none"
    >
      {/* แสงชมพูระเรื่อนุ่มๆ ตอนกดรัก */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.45, 0] }}
        transition={{ duration: 1.8, ease: "easeInOut" }}
        className="absolute inset-0 bg-gradient-to-b from-pink-200/50 via-rose-100/30 to-transparent"
      />

      {drops.map((drop) => (
        <motion.div
          key={drop.id}
          initial={{
            y: "-12vh",
            x: 0,
            opacity: 0,
            rotate: 0,
            scale: 0.7,
          }}
          animate={{
            y: "112vh",
            x: [0, drop.drift, -drop.drift * 0.5],
            opacity: [0, 1, 1, 0.85],
            rotate: [0, drop.rotate, -drop.rotate * 0.6],
            scale: [0.8, 1.1, 1],
          }}
          transition={{
            duration: drop.duration,
            delay: drop.delay,
            ease: "easeIn",
          }}
          style={{
            left: `${drop.left}%`,
            fontSize: `${drop.size}px`,
          }}
          className="absolute top-0 drop-shadow-sm will-change-transform"
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}
