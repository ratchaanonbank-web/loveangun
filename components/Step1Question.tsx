"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

interface Step1QuestionProps {
  noClickCount: number;
  isHeartRaining: boolean;
  onNoClick: () => void;
  onYesClick: () => void;
}

const TEASE_MESSAGES = [
  "ตอบดีๆ น้าา หัวใจแบงค์เต้นตึกตักรอฟังอยู่~ 💓",
  "อ้าวว มือลั่นไปโดนปุ่มไม่รักหรอคะ 🥺",
  "แน่ใจหรอองุ่นนน คิดดีๆ อีกทีน้าา 😭💗",
  "ปุ่มไม่รักวิ่งหนีแล้วว กดรักเถอะคนดี~ 🙈",
  "งื้ออ ใจร้ายจังง กดปุ่มสีชมพูเร็ววว 💓",
  "หนีไม่พ้นหรอกก ปุ่มรักใหญ่ขนาดนี้แล้ว กดเลยย! 🥰💖",
];

export default function Step1Question({
  noClickCount,
  isHeartRaining,
  onNoClick,
  onYesClick,
}: Step1QuestionProps) {
  const yesBtnRef = useRef<HTMLButtonElement | null>(null);
  const inlineNoBtnRef = useRef<HTMLButtonElement | null>(null);
  const escapedNoBtnRef = useRef<HTMLButtonElement | null>(null);

  const [mounted, setMounted] = useState(false);
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null);
  const [originPos, setOriginPos] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const getSafeRandomPosition = useCallback(
    (currentX?: number, currentY?: number) => {
      const vw = window.visualViewport?.width ?? window.innerWidth;
      const vh = window.visualViewport?.height ?? window.innerHeight;

      const btnEl = escapedNoBtnRef.current ?? inlineNoBtnRef.current;
      const btnW = btnEl?.offsetWidth ? Math.ceil(btnEl.offsetWidth) : 112;
      const btnH = btnEl?.offsetHeight ? Math.ceil(btnEl.offsetHeight) : 48;

      const marginX = 16;
      const minTop = 76;
      const marginBottom = 28;

      const maxX = Math.max(marginX, vw - btnW - marginX);
      const maxY = Math.max(minTop, vh - btnH - marginBottom);

      const yesRect = yesBtnRef.current?.getBoundingClientRect();
      const buffer = 16;

      let bestCandidate = {
        x: marginX + Math.random() * (maxX - marginX),
        y: minTop + Math.random() * (maxY - minTop),
      };

      for (let i = 0; i < 25; i++) {
        const candX = Math.round(marginX + Math.random() * (maxX - marginX));
        const candY = Math.round(minTop + Math.random() * (maxY - minTop));

        const overlapsYes = yesRect
          ? !(
              candX + btnW + buffer < yesRect.left ||
              candX - buffer > yesRect.right ||
              candY + btnH + buffer < yesRect.top ||
              candY - buffer > yesRect.bottom
            )
          : false;

        const distFromPrev =
          currentX !== undefined && currentY !== undefined
            ? Math.hypot(candX - currentX, candY - currentY)
            : 999;

        if (!overlapsYes && distFromPrev >= 65) {
          return { x: candX, y: candY };
        }

        if (!overlapsYes) {
          bestCandidate = { x: candX, y: candY };
        }
      }

      return {
        x: Math.min(Math.max(marginX, Math.round(bestCandidate.x)), maxX),
        y: Math.min(Math.max(minTop, Math.round(bestCandidate.y)), maxY),
      };
    },
    []
  );

  // ป้องกันปุ่มหลุดขอบจอเมื่อหมุนจอหรือแถบ Browser มือถือยืด-หด
  useEffect(() => {
    if (!noPos) return;

    const handleResize = () => {
      const vw = window.visualViewport?.width ?? window.innerWidth;
      const vh = window.visualViewport?.height ?? window.innerHeight;
      const btnW = escapedNoBtnRef.current?.offsetWidth ?? 112;
      const btnH = escapedNoBtnRef.current?.offsetHeight ?? 48;

      const maxX = Math.max(16, vw - btnW - 16);
      const maxY = Math.max(76, vh - btnH - 28);

      setNoPos((prev) =>
        prev
          ? {
              x: Math.min(Math.max(16, prev.x), maxX),
              y: Math.min(Math.max(76, prev.y), maxY),
            }
          : prev
      );
    };

    window.addEventListener("resize", handleResize);
    window.visualViewport?.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.visualViewport?.removeEventListener("resize", handleResize);
    };
  }, [noPos]);

  const handleNoButtonPress = () => {
    if (isHeartRaining) return;

    if (!noPos && inlineNoBtnRef.current) {
      const rect = inlineNoBtnRef.current.getBoundingClientRect();
      setOriginPos({ x: rect.left, y: rect.top });
      const next = getSafeRandomPosition(rect.left, rect.top);
      setNoPos(next);
    } else {
      const next = getSafeRandomPosition(noPos?.x, noPos?.y);
      setNoPos(next);
    }

    onNoClick();
  };

  // คำนวณขนาดปุ่ม "รัก" ให้ใหญ่ขึ้นทีละนิดแต่ไม่ล้นหน้าจอมือถือ 100%
  const yesFontSize = Math.min(19 + noClickCount * 2.8, 32);
  const yesPaddingX = Math.min(34 + noClickCount * 8, 74);
  const yesPaddingY = Math.min(14 + noClickCount * 3.5, 28);

  const subtitleText =
    TEASE_MESSAGES[Math.min(noClickCount, TEASE_MESSAGES.length - 1)];

  return (
    <>
      <div className="w-full bg-white/85 backdrop-blur-md border-2 border-pink-100/90 rounded-[2rem] shadow-card p-6 sm:p-8 text-center relative overflow-hidden">
        {/* ของตกแต่งมุมการ์ด */}
        <div className="absolute top-4 right-5 text-pink-300 pointer-events-none">
          <Sparkles className="w-5 h-5 animate-pulse" />
        </div>

        {/* ไอคอนหัวใจดุ๊กดิ๊กด้านบน */}
        <motion.div
          animate={{ scale: [1, 1.12, 1], rotate: [0, 4, -4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-to-br from-pink-100 via-rose-50 to-white border-2 border-pink-200/70 flex items-center justify-center shadow-sweet"
        >
          <Heart className="w-10 h-10 text-pastel-deepRose fill-pastel-deepRose" />
        </motion.div>

        {/* หัวข้อคำถามหลัก */}
        <h1 className="text-2xl sm:text-3xl font-bold text-pastel-berry leading-relaxed mb-2">
          องุ่นรักแบงค์มั้ย?
        </h1>

        {/* ข้อความน่ารักๆ เปลี่ยนตามจำนวนการกดไม่รัก */}
        <motion.p
          key={subtitleText}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="text-sm sm:text-base text-pastel-mutedBerry mb-7 min-h-[3rem] flex items-center justify-center px-2"
        >
          {subtitleText}
        </motion.p>

        {/* โซนปุ่มกด */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 w-full min-h-[4.5rem]">
          <motion.button
            ref={yesBtnRef}
            type="button"
            disabled={isHeartRaining}
            onClick={onYesClick}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.93 }}
            animate={{
              fontSize: `${yesFontSize}px`,
              paddingLeft: `${yesPaddingX}px`,
              paddingRight: `${yesPaddingX}px`,
              paddingTop: `${yesPaddingY}px`,
              paddingBottom: `${yesPaddingY}px`,
            }}
            transition={{ type: "spring", stiffness: 360, damping: 20 }}
            className="max-w-full rounded-full bg-gradient-to-r from-pastel-rose to-pastel-deepRose text-white font-bold shadow-button hover:brightness-105 active:brightness-95 touch-manipulation select-none inline-flex items-center justify-center gap-2 leading-tight break-words"
          >
            <span>รัก</span>
            <span>❤️</span>
          </motion.button>

          {/* ปุ่ม "ไม่รัก" ตอนยังไม่ได้กดหนี จะวางอยู่คู่กันในการ์ด */}
          {!noPos && !isHeartRaining && (
            <motion.button
              ref={inlineNoBtnRef}
              type="button"
              onClick={handleNoButtonPress}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.92 }}
              className="px-7 py-3.5 rounded-full bg-pink-50 hover:bg-pink-100/80 text-pastel-mutedBerry border-2 border-pink-200/80 font-semibold text-base sm:text-lg shadow-sm touch-manipulation select-none transition-colors"
            >
              ไม่รัก
            </motion.button>
          )}
        </div>

        {noClickCount > 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 text-xs text-pink-400 font-medium"
          >
            แอบกดไม่รักไปแล้ว {noClickCount} ครั้ง แบงค์แอบจดไว้แล้วน้าา 😝
          </motion.p>
        )}
      </div>

      {/* ปุ่ม "ไม่รัก" เมื่อเริ่มวิ่งหนี จะใช้ Portal ยึดตามกรอบหน้าจอจริง 100% ไม่ล้นจอ */}
      {mounted &&
        noPos &&
        !isHeartRaining &&
        createPortal(
          <motion.button
            ref={escapedNoBtnRef}
            type="button"
            onClick={handleNoButtonPress}
            initial={{ x: originPos.x, y: originPos.y, scale: 0.95 }}
            animate={{
              x: noPos.x,
              y: noPos.y,
              scale: 1,
              rotate: noClickCount % 2 === 0 ? -4 : 4,
            }}
            whileTap={{ scale: 0.88 }}
            transition={{
              type: "spring",
              stiffness: 420,
              damping: 24,
            }}
            style={{ top: 0, left: 0 }}
            className="fixed z-30 px-6 py-3 rounded-full bg-white/95 backdrop-blur-sm text-pastel-mutedBerry border-2 border-pink-200 font-semibold text-base shadow-sweet touch-manipulation select-none whitespace-nowrap"
          >
            ไม่รัก 😜
          </motion.button>,
          document.body
        )}
    </>
  );
}
