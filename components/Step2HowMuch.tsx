"use client";

import { motion } from "framer-motion";
import { HeartHandshake, Sparkles } from "lucide-react";

interface Step2HowMuchProps {
  onSelectAnswer: (answer: string) => void;
}

export default function Step2HowMuch({ onSelectAnswer }: Step2HowMuchProps) {
  return (
    <div className="w-full bg-white/85 backdrop-blur-md border-2 border-pink-100/90 rounded-[2rem] shadow-card p-6 sm:p-8 text-center relative overflow-hidden">
      <div className="absolute top-4 left-5 text-pink-300 pointer-events-none">
        <Sparkles className="w-5 h-5 animate-pulse" />
      </div>

      {/* ไอคอนหัวใจคู่ */}
      <motion.div
        animate={{ y: [0, -6, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className="w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-to-br from-pink-100 via-rose-50 to-white border-2 border-pink-200/70 flex items-center justify-center shadow-sweet"
      >
        <HeartHandshake className="w-10 h-10 text-pastel-deepRose" />
      </motion.div>

      {/* หัวข้อหน้า 2 */}
      <h1 className="text-2xl sm:text-3xl font-bold text-pastel-berry leading-relaxed mb-2">
        องุ่นรักแบงค์มากมั้ย??
      </h1>
      <p className="text-sm sm:text-base text-pastel-mutedBerry mb-7">
        เย้~ รู้แล้วว่ารัก แต่ไหนบอกหน่อยซิว่ามากแค่ไหนน้าา 🥰✨
      </p>

      {/* ตัวเลือก 2 ปุ่ม */}
      <div className="flex flex-col gap-3.5 w-full max-w-xs mx-auto">
        <motion.button
          type="button"
          onClick={() => onSelectAnswer("มากกๆๆ")}
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 400, damping: 18 }}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-pink-100 via-pink-50 to-rose-100 hover:from-pink-200 hover:to-rose-200 border-2 border-pink-200 text-pastel-berry font-bold text-lg shadow-sm touch-manipulation select-none flex items-center justify-center gap-2.5"
        >
          <span>มากกๆๆ</span>
          <span>💗</span>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => onSelectAnswer("มากกกที่สุด")}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 400, damping: 18 }}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-pastel-rose to-pastel-deepRose text-white font-bold text-lg shadow-button hover:brightness-105 touch-manipulation select-none flex items-center justify-center gap-2.5"
        >
          <span>มากกกที่สุด</span>
          <span>💖✨</span>
        </motion.button>
      </div>
    </div>
  );
}
