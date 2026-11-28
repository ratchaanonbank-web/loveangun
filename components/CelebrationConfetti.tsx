"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface ConfettiPiece {
  id: number;
  left: number;
  delay: number;
  duration: number;
  drift: number;
  size: number;
  color: string;
  isEmoji: boolean;
  emoji: string;
}

const COLORS = [
  "#FF8FAB",
  "#FFC2D4",
  "#FB6F92",
  "#FFE5EC",
  "#FFD6A5",
  "#FFCAD4",
];

const EMOJIS = ["❤️", "💖", "💕", "🌸", "✨", "💌"];

export default function CelebrationConfetti() {
  const pieces = useMemo<ConfettiPiece[]>(() => {
    return Array.from({ length: 42 }, (_, i) => ({
      id: i,
      left: ((i * 23 + 7) % 92) + 4,
      delay: ((i * 17) % 120) / 100,
      duration: 2.4 + ((i * 29) % 180) / 100,
      drift: (i % 2 === 0 ? 1 : -1) * (18 + ((i * 13) % 36)),
      size: 14 + ((i * 9) % 14),
      color: COLORS[i % COLORS.length],
      isEmoji: i % 3 === 0,
      emoji: EMOJIS[i % EMOJIS.length],
    }));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none overflow-hidden select-none"
    >
      {pieces.map((piece) => (
        <motion.div
          key={piece.id}
          initial={{
            y: "-10vh",
            x: 0,
            opacity: 0,
            rotate: 0,
          }}
          animate={{
            y: "110vh",
            x: [0, piece.drift, -piece.drift * 0.7, piece.drift * 0.4],
            opacity: [0, 1, 1, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: "easeOut",
            repeat: Infinity,
            repeatDelay: 1.2,
          }}
          style={{
            left: `${piece.left}%`,
          }}
          className="absolute top-0 will-change-transform"
        >
          {piece.isEmoji ? (
            <span style={{ fontSize: `${piece.size + 4}px` }}>{piece.emoji}</span>
          ) : (
            <span
              style={{
                width: `${piece.size}px`,
                height: `${piece.size * 0.6}px`,
                backgroundColor: piece.color,
              }}
              className="block rounded-full shadow-sm"
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
