"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";

interface Step3LoveGifProps {
  onNext: () => void;
}

export default function Step3LoveGif({ onNext }: Step3LoveGifProps) {
  const [gifMissing, setGifMissing] = useState(false);

  return (
    <div className="w-full bg-white/85 backdrop-blur-md border-2 border-pink-100/90 rounded-[2rem] shadow-card p-6 sm:p-8 text-center relative overflow-hidden">
      {/* กรอบรูป GIF น้องหมีส่งจุ๊บตรงกลาง ขอบมน น่ารักๆ */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 280, damping: 20 }}
        className="relative mx-auto mb-6 w-56 h-56 sm:w-64 sm:h-64 rounded-3xl bg-gradient-to-b from-pink-50 to-rose-50/70 p-2.5 border-2 border-pink-200/80 shadow-sweet flex items-center justify-center overflow-hidden"
      >
        {!gifMissing ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/bear-blowakiss.gif"
            alt="Bear blowing a kiss"
            onError={() => setGifMissing(true)}
            className="w-full h-full object-contain rounded-2xl select-none"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-3">
            <motion.div
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="text-6xl mb-2"
            >
              🧸😘💖
            </motion.div>
            <p className="text-xs text-pastel-mutedBerry leading-snug">
              วางไฟล์ <code className="text-pastel-deepRose font-semibold">bear-blowakiss.gif</code>{" "}
              ไว้ในโฟลเดอร์ <code className="text-pastel-deepRose font-semibold">public/</code> เพื่อแสดง GIF นะคะ
            </p>
          </div>
        )}

        {/* หัวใจเล็กๆ ตกแต่งมุมกรอบรูป */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [-8, 8, -8] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 shadow-sm flex items-center justify-center"
        >
          <Heart className="w-4 h-4 text-pastel-deepRose fill-pastel-deepRose" />
        </motion.div>
      </motion.div>

      {/* ข้อความบอกรักด้านล่าง GIF */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="text-xl sm:text-2xl font-bold text-pastel-berry leading-relaxed mb-7 px-1"
      >
        เค้ารักเธอมากกๆๆๆๆ รักที่สุดในสามโลกกเลยย
      </motion.h2>

      {/* ปุ่มถัดไป */}
      <motion.button
        type="button"
        onClick={onNext}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: "spring", stiffness: 400, damping: 18 }}
        className="px-9 py-3.5 rounded-full bg-gradient-to-r from-pastel-rose to-pastel-deepRose text-white font-bold text-lg shadow-button hover:brightness-105 touch-manipulation select-none inline-flex items-center justify-center gap-2"
      >
        <span>ถัดไป</span>
        <ArrowRight className="w-5 h-5" />
      </motion.button>
    </div>
  );
}
