"use client";

import { motion } from "framer-motion";

interface FloatingHeartItem {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  sway: number;
  opacity: number;
  symbol: string;
}

const FLOATING_HEARTS: FloatingHeartItem[] = [
  { id: 1, left: "6%", size: 18, duration: 13, delay: 0, sway: 18, opacity: 0.35, symbol: "💗" },
  { id: 2, left: "14%", size: 24, duration: 16, delay: 2.5, sway: -22, opacity: 0.28, symbol: "🌸" },
  { id: 3, left: "23%", size: 15, duration: 11, delay: 4, sway: 15, opacity: 0.32, symbol: "💕" },
  { id: 4, left: "34%", size: 22, duration: 15, delay: 1.2, sway: -18, opacity: 0.25, symbol: "🤍" },
  { id: 5, left: "45%", size: 16, duration: 12, delay: 5.5, sway: 20, opacity: 0.3, symbol: "💖" },
  { id: 6, left: "56%", size: 26, duration: 17, delay: 0.8, sway: -24, opacity: 0.24, symbol: "💗" },
  { id: 7, left: "67%", size: 18, duration: 13.5, delay: 3.2, sway: 16, opacity: 0.32, symbol: "✨" },
  { id: 8, left: "76%", size: 21, duration: 14.5, delay: 6, sway: -19, opacity: 0.28, symbol: "💕" },
  { id: 9, left: "86%", size: 16, duration: 12.5, delay: 1.8, sway: 14, opacity: 0.34, symbol: "🌸" },
  { id: 10, left: "93%", size: 22, duration: 15.5, delay: 4.4, sway: -16, opacity: 0.26, symbol: "💗" },
  { id: 11, left: "18%", size: 20, duration: 14, delay: 7.2, sway: 20, opacity: 0.25, symbol: "💖" },
  { id: 12, left: "62%", size: 15, duration: 11.5, delay: 8.1, sway: -15, opacity: 0.3, symbol: "🤍" },
];

export default function FloatingHearts() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
    >
      {/* แสงฟุ้งพาสเทลนุ่มๆ ด้านหลัง */}
      <div className="absolute -top-24 -left-20 w-72 h-72 rounded-full bg-pink-200/35 blur-3xl" />
      <div className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-rose-200/30 blur-3xl" />
      <div className="absolute -bottom-24 left-1/4 w-72 h-72 rounded-full bg-amber-100/45 blur-3xl" />

      {FLOATING_HEARTS.map((heart) => (
        <motion.span
          key={heart.id}
          style={{
            left: heart.left,
            fontSize: `${heart.size}px`,
            opacity: heart.opacity,
          }}
          className="absolute -bottom-12 will-change-transform"
          animate={{
            y: ["0vh", "-112vh"],
            x: [0, heart.sway, -heart.sway * 0.6, 0],
            rotate: [0, 12, -12, 0],
          }}
          transition={{
            y: {
              duration: heart.duration,
              repeat: Infinity,
              ease: "linear",
              delay: heart.delay,
            },
            x: {
              duration: heart.duration * 0.6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: heart.delay,
            },
            rotate: {
              duration: heart.duration * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: heart.delay,
            },
          }}
        >
          {heart.symbol}
        </motion.span>
      ))}
    </div>
  );
}
