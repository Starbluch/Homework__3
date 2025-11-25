// src/hooks/useEventListener.jsx
import { useEffect, useRef, useMemo } from "react";

export function useEventListener(target, type, handler, options = {}) {
  const savedHandler = useRef(handler);

  useEffect(() => {
    savedHandler.current = handler;
  }, [handler]);

  // Мемоізація options для стабільності
  const memoOptions = useMemo(() => {
    const opt = { ...options };
    if (type === "scroll" && opt.passive == null) {
      opt.passive = true;
    }
    return opt;
  }, [options, type]);

  useEffect(() => {
    const element = typeof target === "function" ? target() : target;
    if (!element?.addEventListener) return;

    const listener = (e) => savedHandler.current(e);
    element.addEventListener(type, listener, memoOptions);

    return () => element.removeEventListener(type, listener, memoOptions);
  }, [target, type, memoOptions]);
}
