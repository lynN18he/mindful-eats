"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SosModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SosModal({ isOpen, onClose }: SosModalProps) {
  const [isInhaling, setIsInhaling] = useState(true);

  useEffect(() => {
    if (!isOpen) {
      setIsInhaling(true);
      return;
    }

    // 每4秒切换一次呼吸状态
    const interval = setInterval(() => {
      setIsInhaling((prev) => !prev);
    }, 4000);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#F7F5F2]/95 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative flex flex-col items-center justify-center px-6"
          onClick={(e) => e.stopPropagation()}
        >
          {/* 呼吸动画圆形 */}
          <div className="relative mb-12">
            {/* 外层圆形 */}
            <motion.div
              className="h-64 w-64 rounded-full border-4 border-[#7D9D9C]/30 bg-[#7D9D9C]/10"
              animate={{
                scale: isInhaling ? [1, 1.5] : [1.5, 1],
              }}
              transition={{
                duration: 4,
                ease: "easeInOut",
              }}
            />
            {/* 内层圆形 */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{
                scale: isInhaling ? [1, 1.5] : [1.5, 1],
              }}
              transition={{
                duration: 4,
                ease: "easeInOut",
              }}
            >
              <div className="h-32 w-32 rounded-full border-4 border-[#7D9D9C]/50 bg-[#7D9D9C]/20" />
            </motion.div>
          </div>

          {/* 文字提示 */}
          <motion.p
            key={isInhaling ? "inhale" : "exhale"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-12 text-2xl font-medium text-[#2C3639]"
          >
            {isInhaling ? "吸气..." : "呼气..."}
          </motion.p>

          {/* 关闭按钮 */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="rounded-full bg-[#7D9D9C] px-8 py-3 text-base font-medium text-white shadow-lg transition-colors hover:bg-[#7D9D9C]/90"
          >
            我感觉好一点了
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

