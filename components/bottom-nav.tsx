"use client";

import { Heart, MessageCircle, BarChart2 } from "lucide-react";
import { cn } from "@/lib/utils";

type TabType = "home" | "chat" | "insight";

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const tabs = [
  {
    id: "home" as TabType,
    label: "当下",
    icon: Heart,
  },
  {
    id: "chat" as TabType,
    label: "倾诉",
    icon: MessageCircle,
  },
  {
    id: "insight" as TabType,
    label: "洞察",
    icon: BarChart2,
  },
];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:left-1/2 md:-translate-x-1/2 md:w-[430px]">
      <div className="mx-auto w-full max-w-[430px]">
        <div 
          className="flex items-center justify-around border-t border-[#E4DCCF]/50 bg-[#F7F5F2]/80 backdrop-blur-md px-4 py-3"
          style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 rounded-lg px-4 py-2 transition-all duration-200",
                  "active:scale-95",
                  isActive
                    ? "text-[#7D9D9C]"
                    : "text-[#2C3639]/50"
                )}
                aria-label={tab.label}
              >
                <Icon
                  size={24}
                  strokeWidth={isActive ? 2.5 : 2}
                  className={cn(
                    "transition-all duration-200",
                    isActive && "scale-110"
                  )}
                />
                <span
                  className={cn(
                    "text-xs font-medium transition-all duration-200",
                    isActive ? "opacity-100" : "opacity-60"
                  )}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

