"use client";

import { motion } from "framer-motion";
import { TrendingDown, Flame } from "lucide-react";

export default function InsightView() {
  // 模拟数据 - 本周焦虑指数（从高到低，显示下降趋势）
  const anxietyData = [75, 68, 62, 55, 48, 42, 35];
  const days = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];

  // 计算 SVG 路径点
  const maxValue = Math.max(...anxietyData);
  const minValue = Math.min(...anxietyData);
  const range = maxValue - minValue;
  const width = 280;
  const height = 120;
  const padding = 20;

  const points = anxietyData.map((value, index) => {
    const x = padding + (index * (width - padding * 2)) / (anxietyData.length - 1);
    const y = height - padding - ((value - minValue) / range) * (height - padding * 2);
    return { x, y };
  });

  const pathData = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  return (
    <div className="min-h-screen px-4 pb-24 pt-6">
      <div className="mx-auto max-w-2xl space-y-6">
        {/* 页面标题 */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-[#2C3639]">洞察</h1>
          <p className="mt-1 text-sm text-[#2C3639]/60">
            看看你的进步，每一步都值得庆祝
          </p>
        </div>

        {/* 连胜统计卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl border border-[#E4DCCF]/50 bg-gradient-to-br from-[#F7F5F2] to-[#E4DCCF]/30 p-6 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E79E85]/20">
              <Flame className="text-[#E79E85]" size={24} />
            </div>
            <div>
              <p className="text-sm text-[#2C3639]/60">连续打卡</p>
              <p className="text-2xl font-semibold text-[#2C3639]">
                已连续打卡 <span className="text-[#7D9D9C]">3</span> 天
              </p>
            </div>
          </div>
        </motion.div>

        {/* 情绪趋势图表卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="rounded-2xl border border-[#E4DCCF]/50 bg-white p-6 shadow-sm"
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#2C3639]">
              本周焦虑指数趋势
            </h2>
            <div className="flex items-center gap-1 text-[#7D9D9C]">
              <TrendingDown size={18} />
              <span className="text-sm font-medium">下降中</span>
            </div>
          </div>

          {/* SVG 图表 */}
          <div className="relative w-full overflow-x-auto">
            <svg
              width={width}
              height={height}
              viewBox={`0 0 ${width} ${height}`}
              className="mx-auto"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* 网格线 */}
              {[0, 1, 2, 3].map((i) => (
                <line
                  key={i}
                  x1={padding}
                  y1={padding + (i * (height - padding * 2)) / 3}
                  x2={width - padding}
                  y2={padding + (i * (height - padding * 2)) / 3}
                  stroke="#E4DCCF"
                  strokeWidth={0.5}
                  strokeDasharray="2 2"
                />
              ))}

              {/* 数据点连线 */}
              <motion.path
                d={pathData}
                fill="none"
                stroke="#7D9D9C"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />

              {/* 数据点 */}
              {points.map((point, index) => (
                <motion.circle
                  key={index}
                  cx={point.x}
                  cy={point.y}
                  r={4}
                  fill="#7D9D9C"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                />
              ))}

              {/* X 轴标签 */}
              {days.map((day, index) => {
                const x = padding + (index * (width - padding * 2)) / (days.length - 1);
                return (
                  <text
                    key={index}
                    x={x}
                    y={height - 5}
                    textAnchor="middle"
                    className="text-xs fill-[#2C3639]/50"
                    fontSize="10"
                  >
                    {day}
                  </text>
                );
              })}
            </svg>

            {/* Y 轴标签 */}
            <div className="absolute -left-8 top-0 flex h-full flex-col justify-between py-2 text-xs text-[#2C3639]/50">
              <span>{maxValue}</span>
              <span>{Math.round((maxValue + minValue) / 2)}</span>
              <span>{minValue}</span>
            </div>
          </div>

          <p className="mt-4 text-sm text-[#2C3639]/60">
            焦虑指数正在逐日下降，继续保持！
          </p>
        </motion.div>

        {/* 认知重构卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="rounded-2xl border-l-4 border-[#7D9D9C] bg-gradient-to-br from-[#7D9D9C]/5 to-[#E4DCCF]/20 p-6 shadow-sm"
        >
          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <span className="text-2xl leading-none text-[#7D9D9C]">"</span>
              <p className="flex-1 text-base leading-relaxed text-[#2C3639] italic">
                注意到了吗？每次使用 SOS 呼吸功能后，你的心率变异性 (HRV)
                都有所改善。身体正在变强。
              </p>
              <span className="text-2xl leading-none text-[#7D9D9C]">"</span>
            </div>
            <div className="mt-4 border-t border-[#E4DCCF]/50 pt-3">
              <p className="text-sm text-[#2C3639]/60">
                — 来自你的身体数据
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

