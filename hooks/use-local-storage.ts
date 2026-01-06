"use client";

import { useState, useEffect } from "react";

/**
 * 自定义 Hook：用于将数据持久化保存到 localStorage
 * @param key localStorage 的 key
 * @param initialValue 初始值
 * @returns [storedValue, setValue] - 存储的值和更新函数
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void] {
  // 状态初始化：从 localStorage 读取或使用初始值
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // 更新函数：同时更新状态和 localStorage
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // 使用函数式更新确保获取最新值
      setStoredValue((prevValue) => {
        const valueToStore =
          value instanceof Function ? value(prevValue) : value;
        
        // 保存到 localStorage
        if (typeof window !== "undefined") {
          try {
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
          } catch (storageError) {
            console.error(`Error setting localStorage key "${key}":`, storageError);
          }
        }
        
        return valueToStore;
      });
    } catch (error) {
      console.error(`Error updating state for key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
}

