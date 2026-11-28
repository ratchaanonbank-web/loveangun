"use client";

import { motion } from "framer-motion";
import { Heart, MailCheck, Sparkles } from "lucide-react";
import CelebrationConfetti from "./CelebrationConfetti";

interface Step5SentProps {
  noClickCount: number;
  q2Answer: string;
  letterMessage: string;
}

export default function Step5Sent({
  noClickCount,
  q2Answer,
  letterMessage,
}: Step5SentProps) {
  return (
    <>
      <CelebrationConfetti />

      <div className="w-full bg-white/90 backdrop-blur-md border-2 border-pink-100/90 rounded-[2rem] shadow-card p-6 sm:p-8 text-center relative overflow-hidden">
        {/* ของตกแต่งมุมการ์ด */}
        <div className="absolute top-4 right-5 text-pink-300 pointer-events-none">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        <div className="absolute top-5 left-5 text-pink-200 pointer-events-none">
          <Heart className="w-5 h-5 fill-pink-200 animate-bounce" />
        </div>

        {/* ไอคอนซองจดหมายส่งสำเร็จดุ๊กดิ๊ก */}
        <motion.div
          initial={{ scale: 0, rotate: -12 }}
          animate={{ scale: 1, rotate: [0, -6, 6, 0] }}
          transition={{
            scale: { type: "spring", stiffness: 300, damping: 16 },
            rotate: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
          }}
          className="w-24 h-24 mx-auto mb-5 rounded-full bg-gradient-to-br from-pink-100 via-rose-50 to-white border-2 border-pink-200 flex items-center justify-center shadow-sweet relative"
        >
          <MailCheck className="w-12 h-12 text-pastel-deepRose" />
          <motion.span
            animate={{ y: [0, -5, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="absolute -top-1 -right-1 text-xl select-none"
          >
            💖
          </motion.span>
        </motion.div>

        {/* หัวข้อหลักหน้า 5 ตามที่ต้องการ */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.35 }}
          className="text-2xl sm:text-3xl font-bold text-pastel-berry mb-2.5 leading-relaxed"
        >
          ส่งข้อความถึงแบงค์ละ
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.35 }}
          className="text-sm sm:text-base text-pastel-mutedBerry leading-relaxed mb-6"
        >
          ความในใจขององุ่นบินไปหาแบงค์เรียบร้อยแล้วน้าา
          <br />
          ขอบคุณนะคะคนเก่ง รักองุ่นที่สุดเลยย 🥰✨
        </motion.p>

        {/* กล่องสรุปข้อความที่ส่ง */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="rounded-2xl bg-pink-50/80 border border-pink-100 p-4 text-left space-y-2.5 text-xs sm:text-sm text-pastel-berry"
        >
          <div className="flex items-center justify-between">
            <span className="text-pastel-mutedBerry">ระดับความรัก:</span>
            <span className="font-bold text-pastel-deepRose">
              {q2Answer} 💕
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-pastel-mutedBerry">สถิติปุ่มไม่รัก:</span>
            <span className="font-semibold">
              {noClickCount === 0
                ? "0 ครั้ง (กดรักทันที น่ารักที่สุด! 🥺)"
                : `แอบกดไป ${noClickCount} ครั้ง 😝`}
            </span>
          </div>

          <div className="pt-2 border-t border-pink-200/60">
            <p className="text-pastel-mutedBerry mb-1.5">ข้อความจากองุ่น:</p>
            <p className="text-pastel-berry break-words bg-white/90 rounded-xl p-3 border border-pink-100 leading-relaxed">
              &ldquo;{letterMessage}&rdquo;
            </p>
          </div>
        </motion.div>
      </div>
    </>
  );
}
