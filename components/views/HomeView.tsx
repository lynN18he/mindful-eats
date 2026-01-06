"use client";

import { useState } from "react";
import { Sun, Cloud, CloudRain, CloudLightning } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import SosModal from "@/components/sos-modal";

type WeatherType = "sunny" | "cloudy" | "rainy" | "stormy" | null;

const weatherOptions = [
  { id: "sunny" as WeatherType, icon: Sun, label: "晴" },
  { id: "cloudy" as WeatherType, icon: Cloud, label: "云" },
  { id: "rainy" as WeatherType, icon: CloudRain, label: "雨" },
  { id: "stormy" as WeatherType, icon: CloudLightning, label: "雷暴" },
];

export default function HomeView() {
  const [selectedWeather, setSelectedWeather] = useState<WeatherType>(null);
  const [isSosOpen, setIsSosOpen] = useState(false);

  return (
    <>
      <div className="flex min-h-screen flex-col px-6 pb-24 pt-8">
        {/* 温暖的问候 */}
        <div className="mb-8">
          <h1 className="text-2xl font-medium text-[#2C3639]">
            Hi, 朋友。今天感觉像什么天气？
          </h1>
        </div>

        {/* 情绪打卡 - 天气图标 */}
        <div className="mb-12 flex items-center justify-between gap-3">
          {weatherOptions.map((weather) => {
            const Icon = weather.icon;
            const isSelected = selectedWeather === weather.id;

            return (
              <button
                key={weather.id}
                onClick={() => setSelectedWeather(weather.id)}
                className={cn(
                  "flex flex-1 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-transparent bg-[#E4DCCF]/30 py-4 transition-all duration-200",
                  "active:scale-95",
                  isSelected
                    ? "border-[#7D9D9C] bg-[#7D9D9C]/20 shadow-md"
                    : "hover:bg-[#E4DCCF]/50"
                )}
              >
                <Icon
                  size={32}
                  className={cn(
                    "transition-all duration-200",
                    isSelected ? "text-[#7D9D9C]" : "text-[#2C3639]/50"
                  )}
                  strokeWidth={isSelected ? 2.5 : 2}
                />
                <span
                  className={cn(
                    "text-sm font-medium transition-all duration-200",
                    isSelected ? "text-[#7D9D9C]" : "text-[#2C3639]/60"
                  )}
                >
                  {weather.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* SOS 急救按钮卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto w-full max-w-sm"
        >
          <div className="rounded-3xl border border-[#E4DCCF]/50 bg-gradient-to-br from-[#F7F5F2] to-[#E4DCCF]/30 p-8 shadow-lg">
            <h2 className="mb-4 text-xl font-medium text-[#2C3639]">
              感觉到焦虑要溢出来了？
            </h2>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsSosOpen(true)}
              className="w-full rounded-2xl bg-[#E79E85] px-6 py-4 text-base font-medium text-white shadow-md transition-colors hover:bg-[#E79E85]/90 active:bg-[#E79E85]/80"
            >
              点击和我一起呼吸 (SOS)
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* SOS 模态框 */}
      <SosModal isOpen={isSosOpen} onClose={() => setIsSosOpen(false)} />
    </>
  );
}

