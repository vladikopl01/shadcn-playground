import { useEffect, useState } from "react";
import { getItem, setItem } from "@/lib/local-storage";

export function usePersistedState<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const item = getItem<T>(key);
    return item !== null ? item : initialValue;
  });

  useEffect(() => {
    setItem<T>(key, value);
  }, [key, value]);

  return [value, setValue] as const;
}
