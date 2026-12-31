import { useCallback, useEffect, useRef, useState } from "react";

export function useClipboard(timeoutMs = 2400) {
  const [toastMessage, setToastMessage] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const timerRef = useRef(null);

  const showToast = useCallback(
    (message) => {
      setToastMessage(message);
      setIsVisible(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setIsVisible(false);
      }, timeoutMs);
    },
    [timeoutMs]
  );

  const copyText = useCallback(
    async (value, label = "Text") => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          const textarea = document.createElement("textarea");
          textarea.value = value;
          textarea.setAttribute("readonly", "");
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand("copy");
          document.body.removeChild(textarea);
        }
        showToast(`${label} copied`);
        return true;
      } catch {
        showToast("Copy failed — please select manually");
        return false;
      }
    },
    [showToast]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  return { toastMessage, isVisible, showToast, copyText };
}
