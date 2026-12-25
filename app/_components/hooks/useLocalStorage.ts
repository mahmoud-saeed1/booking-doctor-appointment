"use client";

import { useEffect, useState } from "react";

export function useLocalStorage<T>(
  key: string,
  initialValue: T | (() => T)
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = useState<T>(initialValue);
  const [isLoaded, setIsLoaded] = useState(false);

  //? Read after the first render, so the server and the browser draw the same HTML.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null) {
        setValue(JSON.parse(saved) as T);
      }
    } catch {
      //? Broken or blocked storage: keep the initial value.
    }
    setIsLoaded(true);
  }, [key]);

  //? Save changes, but never overwrite the stored value before it is read.
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(key, JSON.stringify(value));
    }
  }, [key, value, isLoaded]);

  return [value, setValue];
}
