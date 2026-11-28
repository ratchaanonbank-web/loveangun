"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import FloatingHearts from "./FloatingHearts";
import HeartRain from "./HeartRain";
import Step1Question from "./Step1Question";
import Step2HowMuch from "./Step2HowMuch";
import Step3LoveGif from "./Step3LoveGif";
import Step4LoveLetter from "./Step4LoveLetter";
import Step5Sent from "./Step5Sent";

type StepNumber = 1 | 2 | 3 | 4 | 5;

export default function LoveFlow() {
  const [step, setStep] = useState<StepNumber>(1);
  const [q1Answer, setQ1Answer] = useState<string>("รัก");
  const [noClickCount, setNoClickCount] = useState<number>(0);
  const [q2Answer, setQ2Answer] = useState<string>("");
  const [sentMessage, setSentMessage] = useState<string>("");
  const [isHeartRaining, setIsHeartRaining] = useState<boolean>(false);

  const handleNoClick = () => {
    setNoClickCount((prev) => prev + 1);
  };

  const handleYesClick = () => {
    if (isHeartRaining) return;
    setQ1Answer("รัก");
    setIsHeartRaining(true);

    // แสดงฝนหัวใจ ❤️ ตกลงมาเต็มจอประมาณ 1.8 วินาที แล้วเปลี่ยนไปหน้า 2 อัตโนมัติ
    setTimeout(() => {
      setIsHeartRaining(false);
      setStep(2);
    }, 1800);
  };

  const handleSelectQ2 = (answer: string) => {
    setQ2Answer(answer);
    setStep(3);
  };

  const handleSentSuccess = (message: string) => {
    setSentMessage(message);
    setStep(5);
  };

  return (
    <main className="relative min-h-[100dvh] w-full max-w-[100vw] overflow-x-hidden flex flex-col items-center justify-between px-4 py-6 sm:py-10">
      {/* พื้นหลังหัวใจลอยพาสเทลนุ่มนวล */}
      <FloatingHearts />

      {/* เอฟเฟกต์ฝนหัวใจ ❤️ ตอนกดปุ่มรักในหน้า 1 */}
      {isHeartRaining && <HeartRain />}

      {/* แถบหัวใจบอกลำดับหน้าด้านบน (5 หน้า) */}
      <header className="relative z-10 flex items-center gap-2.5 bg-white/75 backdrop-blur-sm px-4 py-2 rounded-full border border-pink-100 shadow-sm">
        {([1, 2, 3, 4, 5] as StepNumber[]).map((num) => {
          const isActive = step >= num;
          return (
            <motion.div
              key={num}
              animate={{
                scale: step === num ? 1.22 : 1,
              }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              className="flex items-center"
            >
              <Heart
                className={`w-4 h-4 transition-colors duration-300 ${
                  isActive
                    ? "text-pastel-deepRose fill-pastel-deepRose"
                    : "text-pink-200 fill-pink-100"
                }`}
              />
            </motion.div>
          );
        })}
      </header>

      {/* คอนเทนเนอร์หลักของแต่ละหน้า (รองรับมือถือ 100%) */}
      <section className="relative z-10 w-full max-w-md my-auto py-4 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.96 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="w-full"
            >
              <Step1Question
                noClickCount={noClickCount}
                isHeartRaining={isHeartRaining}
                onNoClick={handleNoClick}
                onYesClick={handleYesClick}
              />
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.96 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="w-full"
            >
              <Step2HowMuch onSelectAnswer={handleSelectQ2} />
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.96 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="w-full"
            >
              <Step3LoveGif onNext={() => setStep(4)} />
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.96 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="w-full"
            >
              <Step4LoveLetter
                q1Answer={q1Answer}
                noClickCount={noClickCount}
                q2Answer={q2Answer}
                onSentSuccess={handleSentSuccess}
              />
            </motion.div>
          )}

          {step === 5 && (
            <motion.div
              key="step-5"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -18, scale: 0.96 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="w-full"
            >
              <Step5Sent
                noClickCount={noClickCount}
                q2Answer={q2Answer}
                letterMessage={sentMessage}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Footer เล็กๆ น่ารักๆ */}
      <footer className="relative z-10 text-xs text-pastel-mutedBerry/80 text-center select-none">
        Made with 💖 for Angoon
      </footer>
    </main>
  );
}
