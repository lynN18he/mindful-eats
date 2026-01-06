"use client";

import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import { motion } from "framer-motion";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: number;
};

// 模拟 AI 回复库
const mockAiResponses = [
  "深呼吸，亲爱的。那不是你的错，是情绪在说话。",
  "我在听。现在的胃感觉怎么样？是满足还是有点撑？",
  "试着闭上眼睛，感受一下当下的焦虑在身体的哪个部位？",
  "无论发生什么，你都值得被爱。",
];

export default function ChatView() {
  const [messages, setMessages] = useLocalStorage<Message[]>(
    "mindful_chat_history",
    []
  );
  const [inputText, setInputText] = useState("");
  const [isAiTyping, setIsAiTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // 自动滚动到底部
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isAiTyping]);

  // 生成随机 AI 回复
  const getRandomAiResponse = (): string => {
    return mockAiResponses[
      Math.floor(Math.random() * mockAiResponses.length)
    ];
  };

  // 发送消息
  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: `user-${Date.now()}-${Math.random()}`,
      text: inputText.trim(),
      isUser: true,
      timestamp: Date.now(),
    };

    setInputText("");
    
    // 添加用户消息 - 使用函数式更新确保获取最新状态
    setMessages((prev) => [...prev, userMessage]);
    
    setIsAiTyping(true);

    // 模拟 AI 回复延迟
    setTimeout(() => {
      const aiMessage: Message = {
        id: `ai-${Date.now()}-${Math.random()}`,
        text: getRandomAiResponse(),
        isUser: false,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsAiTyping(false);
    }, 1500);
  };

  // 处理回车发送（Shift+Enter 换行）
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-screen flex-col pb-20">
      {/* 消息列表区域 */}
      <div className="flex-1 overflow-y-auto px-4 py-6 no-scrollbar">
        <div className="mx-auto max-w-2xl space-y-4">
          {messages.length === 0 ? (
            <div className="flex h-full items-center justify-center">
              <p className="text-center text-[#2C3639]/60">
                在这里倾诉你的感受，我会静静地听...
              </p>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "flex",
                    message.isUser ? "justify-end" : "justify-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[75%] rounded-2xl px-4 py-3",
                      message.isUser
                        ? "bg-[#7D9D9C] text-white"
                        : "bg-white text-[#2C3639] shadow-sm"
                    )}
                  >
                    <p className="text-base leading-relaxed whitespace-pre-wrap">
                      {message.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </>
          )}

          {/* AI 正在输入状态 */}
          {isAiTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex justify-start"
            >
              <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
                <div className="flex items-center gap-1">
                  <span className="text-sm text-[#2C3639]/60">
                    对方正在输入
                  </span>
                  <div className="flex gap-1">
                    <motion.span
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatType: "loop",
                      }}
                      className="h-1 w-1 rounded-full bg-[#7D9D9C]"
                    />
                    <motion.span
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatType: "loop",
                        delay: 0.2,
                      }}
                      className="h-1 w-1 rounded-full bg-[#7D9D9C]"
                    />
                    <motion.span
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatType: "loop",
                        delay: 0.4,
                      }}
                      className="h-1 w-1 rounded-full bg-[#7D9D9C]"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* 底部输入框 */}
      <div className="border-t border-[#E4DCCF]/50 bg-[#F7F5F2]/80 backdrop-blur-md px-4 py-3">
        <div className="mx-auto flex max-w-2xl items-end gap-3">
          <textarea
            ref={inputRef}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="在这里倾诉你的感受..."
            rows={1}
            className="flex-1 resize-none rounded-2xl border border-[#E4DCCF] bg-white px-4 py-3 text-[#2C3639] placeholder:text-[#2C3639]/40 focus:border-[#7D9D9C] focus:outline-none focus:ring-2 focus:ring-[#7D9D9C]/20"
            style={{
              minHeight: "48px",
              maxHeight: "120px",
            }}
            onInput={(e) => {
              const target = e.target as HTMLTextAreaElement;
              target.style.height = "auto";
              target.style.height = `${Math.min(target.scrollHeight, 120)}px`;
            }}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSend}
            disabled={!inputText.trim() || isAiTyping}
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-full transition-colors",
              inputText.trim() && !isAiTyping
                ? "bg-[#7D9D9C] text-white hover:bg-[#7D9D9C]/90"
                : "bg-[#E4DCCF] text-[#2C3639]/40 cursor-not-allowed"
            )}
            aria-label="发送消息"
          >
            <Send size={20} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
