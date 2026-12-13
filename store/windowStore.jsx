import { createContext, useContext, useState, useCallback } from "react";
import { INITIAL_Z_INDEX, WINDOW_CONFIG } from "#constants";

const WindowContext = createContext(null);

function createInitialWindows() {
  return Object.fromEntries(
    Object.entries(WINDOW_CONFIG).map(([key, cfg]) => [
      key,
      { ...cfg, isMinimized: false, isMaximized: false },
    ]),
  );
}

export function WindowProvider({ children }) {
  const [windows, setWindows] = useState(createInitialWindows);
  const [nextZIndex, setNextZIndex] = useState(INITIAL_Z_INDEX + 1);
  const [darkTheme, setDarkTheme] = useState(false);

  const openWindow = useCallback((windowKey, data = null) => {
    setNextZIndex((z) => {
      const targetZ = z + 1;
      setWindows((prev) => {
        const current = prev[windowKey];
        if (!current) return prev;
        return {
          ...prev,
          [windowKey]: {
            ...current,
            isOpen: true,
            isMinimized: false,
            zIndex: targetZ,
            data: data ?? current.data,
          },
        };
      });
      return targetZ;
    });
  }, []);

  const closeWindow = useCallback((windowKey) => {
    setWindows((prev) => {
      const current = prev[windowKey];
      if (!current) return prev;
      return {
        ...prev,
        [windowKey]: {
          ...current,
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
          zIndex: INITIAL_Z_INDEX,
          data: null,
        },
      };
    });
  }, []);

  const minimizeWindow = useCallback((windowKey) => {
    setWindows((prev) => {
      const current = prev[windowKey];
      if (!current) return prev;
      return {
        ...prev,
        [windowKey]: { ...current, isMinimized: true },
      };
    });
  }, []);

  const toggleMaximizeWindow = useCallback((windowKey) => {
    setWindows((prev) => {
      const current = prev[windowKey];
      if (!current) return prev;
      return {
        ...prev,
        [windowKey]: { ...current, isMaximized: !current.isMaximized },
      };
    });
  }, []);

  const focusWindow = useCallback((windowKey) => {
    setNextZIndex((z) => {
      const targetZ = z + 1;
      setWindows((prev) => {
        const current = prev[windowKey];
        if (!current) return prev;
        return {
          ...prev,
          [windowKey]: { ...current, isMinimized: false, zIndex: targetZ },
        };
      });
      return targetZ;
    });
  }, []);

  const toggleDarkTheme = useCallback(() => {
    setDarkTheme((prev) => !prev);
  }, []);

  return (
    <WindowContext.Provider
      value={{
        windows,
        openWindow,
        closeWindow,
        minimizeWindow,
        toggleMaximizeWindow,
        focusWindow,
        darkTheme,
        toggleDarkTheme,
      }}
    >
      {children}
    </WindowContext.Provider>
  );
}

export function useWindowStore() {
  const ctx = useContext(WindowContext);
  if (!ctx) {
    throw new Error("useWindowStore must be used inside a WindowProvider");
  }
  return ctx;
}
