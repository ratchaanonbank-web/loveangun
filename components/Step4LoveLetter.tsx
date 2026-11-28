"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Loader2, Send } from "lucide-react";

interface Step4LoveLetterProps {
  q1Answer: string;
  noClickCount: number;
  q2Answer: string;
  onSentSuccess: (message: string) => void;
}

export default function Step4LoveLetter({
  q1Answer,
  noClickCount,
  q2Answer,
  onSentSuccess,
}: Step4LoveLetterProps) {
  const [letterMessage, setLetterMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmed = letterMessage.trim();
    if (!trimmed) {
      setErrorMsg("พิมพ์ข้อความบอกแบงค์สักนิดนึงน้าา 🥺💌");
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/responses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          q1Answer,
          noClickCount,
          q2Answer,
          letterMessage: trimmed,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result?.message || "ส่งจดหมายไม่สำเร็จ ลองกดส่งใหม่อีกครั้งนะคะ"
        );
      }

      onSentSuccess(trimmed);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "เกิดข้อผิดพลาดในการส่งข้อความ ลองใหม่อีกครั้งนะคะ"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full relative pt-6">
      {/* ฝาซองจดหมายด้านบน (เปิดออกนุ่มๆ) */}
      <motion.div
        initial={{ rotateX: 140, opacity: 0 }}
        animate={{ rotateX: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{ transformOrigin: "bottom center" }}
        className="mx-auto w-[92%] h-12 bg-gradient-to-b from-pink-200 to-pink-100 rounded-t-[2rem] border-t-2 border-x-2 border-pink-200/90 flex items-center justify-center relative z-0"
      >
        <div className="flex items-center gap-1.5 text-pink-400 text-xs font-semibold tracking-wider">
          <span>♥</span>
          <span>LOVE LETTER</span>
          <span>♥</span>
        </div>
      </motion.div>

      {/* ตัวซองจดหมาย + กระดาษโน้ตขอบลายหัวใจ */}
      <div className="relative z-10 -mt-3 bg-gradient-to-b from-pink-100/95 via-pink-50/95 to-rose-100/95 p-3 sm:p-4 rounded-[2rem] border-2 border-pink-200 shadow-card">
        {/* กระดาษจดหมายด้านในซอง */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ y: 24 }}
          animate={{ y: 0 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 22,
            delay: 0.12,
          }}
          className="bg-[#FFFDFA] rounded-3xl border-2 border-pink-100 p-5 sm:p-7 shadow-sm relative overflow-hidden"
        >
          {/* ขอบลายหัวใจด้านบนกระดาษโน้ต */}
          <div className="flex items-center justify-between border-b border-dashed border-pink-200 pb-3 mb-4">
            <div className="flex items-center gap-1.5 text-pink-300 text-sm select-none">
              <span>💗</span>
              <span>🌸</span>
              <span>💗</span>
              <span>🌸</span>
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-pink-50 text-pastel-deepRose border border-pink-200/70">
              ถึง: แบงค์ 💌
            </span>
          </div>

          {/* หัวข้อคำถามหน้า 4 */}
          <h1 className="text-xl sm:text-2xl font-bold text-pastel-berry text-center mb-1.5">
            มีไรจะบอกแบงค์ไหม?
          </h1>
          <p className="text-xs sm:text-sm text-pastel-mutedBerry text-center mb-4">
            เขียนความในใจใส่ซองจดหมายนี้ส่งให้แบงค์ได้เลยน้าา~ 🥰
          </p>

          {/* ช่องพิมพ์ข้อความ (ใช้ text-base 16px ป้องกัน iOS Safari ซูมหน้าจอ) */}
          <div className="relative mb-4">
            <textarea
              rows={5}
              value={letterMessage}
              onChange={(e) => {
                setLetterMessage(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              disabled={isSubmitting}
              placeholder="พิมพ์ข้อความหวานๆ บอกแบงค์ตรงนี้เลย..."
              className="w-full rounded-2xl border-2 border-pink-200/80 focus:border-pastel-rose focus:ring-4 focus:ring-pink-100 outline-none px-4 py-3 text-base text-pastel-berry placeholder:text-pink-300 love-paper-lines resize-none transition-all disabled:opacity-60"
            />
          </div>

          {/* แสดงแจ้งเตือนกรณีลืมพิมพ์หรือเกิดข้อผิดพลาด */}
          <AnimatePresence>
            {errorMsg && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-4 px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-xs sm:text-sm text-center font-medium"
              >
                {errorMsg}
              </motion.div>
            )}
          </AnimatePresence>

          {/* ปุ่มส่งพร้อมสถานะ Loading */}
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={isSubmitting ? undefined : { scale: 1.03 }}
            whileTap={isSubmitting ? undefined : { scale: 0.95 }}
            className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-pastel-rose to-pastel-deepRose text-white font-bold text-lg shadow-button hover:brightness-105 disabled:opacity-75 disabled:cursor-not-allowed touch-manipulation select-none flex items-center justify-center gap-2.5 transition-all"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>กำลังส่งจดหมายให้แบงค์...</span>
              </>
            ) : (
              <>
                <span>ส่ง</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </motion.button>
        </motion.form>

        {/* ตราครั่งรูปหัวใจตกแต่งขอบล่างซองจดหมาย */}
        <div className="flex justify-center -mt-3.5 relative z-20 pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-9 h-9 rounded-full bg-gradient-to-br from-pastel-rose to-pastel-deepRose border-2 border-white shadow-md flex items-center justify-center"
          >
            <Heart className="w-4 h-4 text-white fill-white" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
