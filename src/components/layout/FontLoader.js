"use client";

import { useEffect } from "react";

export default function FontLoader() {
  useEffect(() => {
    let timeoutId;

    const setLoaded = () => {
      document.documentElement.classList.remove("fonts-loading");
      document.documentElement.classList.add("fonts-loaded");
    };

    if (typeof window !== "undefined") {
      if (document.fonts) {
        // Explicitly load 'Safira March' to force download and await all document fonts
        Promise.all([
          document.fonts.load("700 1em 'Safira March'"),
          document.fonts.ready
        ])
          .then(setLoaded)
          .catch((err) => {
            console.warn("Font loading failed, showing page as fallback:", err);
            setLoaded();
          });

        // Fail-safe: display page after 2 seconds even if font load hangs
        timeoutId = setTimeout(setLoaded, 2000);
      } else {
        // Fallback for older browsers
        setLoaded();
      }
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return null;
}
