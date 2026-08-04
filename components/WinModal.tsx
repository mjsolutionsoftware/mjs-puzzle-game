// components/WinModal.tsx

import { motion } from "framer-motion";
import Image from "next/image";

interface WinModalProps {
  formattedTime: string;
  onLeaderboard: () => void;
  submitting?: boolean;
}

export function WinModal({
  formattedTime,
  onLeaderboard,
  submitting = false,
}: WinModalProps) {
  return (
    <div className="fixed inset-0 bg-[#303030B2]/70 backdrop-blur-[2px] z-50 flex items-center justify-center p-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="relative flex flex-col items-center justify-center w-full max-w-lg"
      >
        <div className="relative min-h-[450px] justify-center border-[4px] border-white shadow-[0_5px_0_0_#FFFFFF] rounded-[32px] w-full flex flex-col items-center gap-12 px-10 pt-10 pb-8 z-10 mx-auto overflow-hidden">
          <Image
            src="/common/background-modal.webp"
            alt="Modal Background"
            fill
            priority
            sizes="(max-width: 512px) 100vw, 512px"
            className="object-cover z-0"
          />

          <h2 className="text-3xl text-white font-black uppercase tracking-wider text-center leading-tight z-10">
            Congratulations!
          </h2>

          <div className="flex flex-col items-center gap-2 w-full max-w-[400px] z-10">
            <p className="text-white font-black uppercase tracking-widest text-sm">
              Your Time
            </p>
            <div className="w-full min-h-12 flex items-center justify-center py-2.5 rounded-full bg-[#624072] border-[3px] border-white shadow-[0_4px_0_0_#FFFFFF]">
              <span className="text-2xl text-white font-black tracking-widest tabular-nums">
                {formattedTime}
              </span>
            </div>
          </div>

          <motion.button
            onClick={onLeaderboard}
            disabled={submitting}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="flex min-h-12 items-center justify-center gap-3 w-full max-w-[400px] mt-4 py-3 rounded-full bg-[#624072] border-[3px] border-white shadow-[0_5px_0_0_#FFFFFF] text-base text-white font-black uppercase tracking-widest transition-all z-10 cursor-pointer"
          >
            {submitting ? "Submitting..." : "View Leaderboard"}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
