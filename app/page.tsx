"use client";

import { useState } from "react";
import BottomNav from "@/components/bottom-nav";
import HomeView from "@/components/views/HomeView";
import ChatView from "@/components/views/ChatView";
import InsightView from "@/components/views/InsightView";

type TabType = "home" | "chat" | "insight";

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>("home");

  const renderView = () => {
    switch (activeTab) {
      case "home":
        return <HomeView />;
      case "chat":
        return <ChatView />;
      case "insight":
        return <InsightView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* 主内容区域 */}
      <main className="pb-20">{renderView()}</main>

      {/* 底部导航栏 */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
