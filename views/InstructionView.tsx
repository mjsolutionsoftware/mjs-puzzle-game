// views/InstructionView.tsx

"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface InstructionViewProps {
  onStart: () => void;
}

const steps = [
  {
    num: "01",
    title: "ARRANGE THE PUZZLE PIECES",
    desc: "Slide and arrange all the puzzle pieces until the picture is complete.",
  },
  {
    num: "02",
    title: "TOUCH AND MOVE",
    desc: "Sentuh dan pindahkan puzzle piece ke posisi yang benar.",
  },
  {
    num: "03",
    title: "FINISH THE PUZZLE",
    desc: "Semua piece harus tersusun sempurna untuk menyelesaikan permainan.",
  },
];

export function InstructionView({ onStart }: InstructionViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden px-12 py-10"
    >
      <div className="relative z-10 flex flex-col items-center gap-20 px-8 max-w-4xl w-full">
        {/* Title */}
        <div className="flex flex-col gap-4">
          <h2 className="text-white text-7xl font-black uppercase text-center leading-none tracking-tight">
            How to Play
          </h2>
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-12 w-full max-w-3xl">
          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.15, type: "spring", stiffness: 100 }}
              className="flex gap-8 items-start w-full"
            >
              <span
                className="font-black leading-none text-white w-24 flex-shrink-0"
                style={{ fontSize: "clamp(3.5rem, 5.5vw, 5.5rem)" }}
              >
                {step.num}
              </span>
              <div className="flex flex-col gap-2 pt-2">
                <h3 className="text-white uppercase tracking-[0.1em] font-black text-2xl">
                  {step.title}
                </h3>
                <p className="text-white/80 font-medium text-xl leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Start button */}
        <div className="mt-4">
          <motion.button
            onClick={onStart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
              "w-72 h-20 px-8 rounded-full font-black text-2xl uppercase tracking-[0.2em] transition-all cursor-pointer flex items-center justify-center",
              "bg-transparent border-[4px] border-white shadow-[0_6px_0_0_#FFFFFF] text-white",
              "active:translate-y-[3px] active:shadow-[0_3px_0_0_#FFFFFF]",
              "hover:brightness-105",
            )}
          >
            START GAME
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
