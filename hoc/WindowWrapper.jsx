import { useEffect, useRef, useState } from "react";
import { useWindowStore } from "#store/windowStore.jsx";

export function WindowShell({ windowKey, title, children, widthClass = "w-[min(92vw,760px)]" }) {
  const {
    windows,
    closeWindow,
    minimizeWindow,
    toggleMaximizeWindow,
    focusWindow,
    darkTheme,
  } = useWindowStore();
  const win = windows[windowKey];
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragState = useRef(null);

  useEffect(() => {
    if (!win?.isOpen || win?.isMinimized) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeWindow(windowKey);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [win?.isOpen, win?.isMinimized, windowKey, closeWindow]);

  if (!win?.isOpen || win?.isMinimized) return null;

  const handlePointerDown = (e) => {
    if (win.isMaximized || e.target.closest("button")) return;
    focusWindow(windowKey);
    dragState.current = {
      startX: e.clientX - offset.x,
      startY: e.clientY - offset.y,
    };
    const onMove = (ev) => {
      if (!dragState.current) return;
      setOffset({
        x: ev.clientX - dragState.current.startX,
        y: ev.clientY - dragState.current.startY,
      });
    };
    const onUp = () => {
      dragState.current = null;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  return (
    <section
      id={windowKey}
      role="dialog"
      aria-label={title}
      onMouseDown={() => focusWindow(windowKey)}
      className={`fixed rounded-xl overflow-hidden shadow-2xl border transition-shadow ${
        darkTheme
          ? "bg-slate-900 text-slate-100 border-slate-700"
          : "bg-white text-slate-900 border-black/15"
      } ${
        win.isMaximized
          ? "inset-4 top-14 bottom-20 w-auto max-h-none"
          : `top-16 left-1/2 max-h-[76vh] ${widthClass}`
      }`}
      style={{
        zIndex: win.zIndex,
        transform: win.isMaximized
          ? "none"
          : `translate(calc(-50% + ${offset.x}px), ${offset.y}px)`,
      }}
    >
      <div
        id="window-header"
        onPointerDown={handlePointerDown}
        className={`flex items-center justify-between px-4 py-2.5 border-b select-none cursor-grab active:cursor-grabbing ${
          darkTheme ? "bg-slate-800 border-slate-700" : "bg-gray-100 border-gray-200"
        }`}
      >
        <div id="window-controls" className="flex items-center gap-2">
          <button
            type="button"
            aria-label={`Close ${title}`}
            onClick={() => closeWindow(windowKey)}
            className="w-3.5 h-3.5 rounded-full bg-[#ff6157] hover:brightness-90 cursor-pointer"
          />
          <button
            type="button"
            aria-label={`Minimize ${title}`}
            onClick={() => minimizeWindow(windowKey)}
            className="w-3.5 h-3.5 rounded-full bg-[#ffc030] hover:brightness-90 cursor-pointer"
          />
          <button
            type="button"
            aria-label={`Toggle maximize ${title}`}
            onClick={() => toggleMaximizeWindow(windowKey)}
            className="w-3.5 h-3.5 rounded-full bg-[#2acb42] hover:brightness-90 cursor-pointer"
          />
        </div>
        <h2 className="text-xs font-semibold tracking-wide opacity-80">{title}</h2>
        <span className="w-12" />
      </div>
      <div className="overflow-y-auto max-h-[calc(76vh-44px)] p-5">{children}</div>
    </section>
  );
}
