import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Tooltip } from "react-tooltip";
import { dockApps } from "#constants";
import { useWindowStore } from "#store/windowStore.jsx";

gsap.registerPlugin(useGSAP);

const Dock = () => {
  const dockRef = useRef(null);
  const { windows, openWindow, closeWindow } = useWindowStore();

  useGSAP(() => {
    const dock = dockRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!dock || reduced) return;

    const icons = dock.querySelectorAll(".dock-icon");

    const animateIcons = (mouseX) => {
      const { left } = dock.getBoundingClientRect();
      icons.forEach((icon) => {
        const { left: iconLeft, width } = icon.getBoundingClientRect();
        const iconCenter = iconLeft - left + width / 2;
        const distance = Math.abs(mouseX - iconCenter);
        const intensity = Math.exp(-(distance ** 2.5) / 15000);
        gsap.to(icon, {
          scale: 1 + 0.25 * intensity,
          y: -15 * intensity,
          duration: 0.2,
          ease: "power1.out",
        });
      });
    };

    const handleMouseMove = (event) => {
      const { left } = dock.getBoundingClientRect();
      animateIcons(event.clientX - left);
    };

    const resetIcons = () => {
      icons.forEach((icon) => {
        gsap.to(icon, { scale: 1, y: 0, duration: 0.3, ease: "power1.out" });
      });
    };

    dock.addEventListener("mousemove", handleMouseMove);
    dock.addEventListener("mouseleave", resetIcons);
    return () => {
      dock.removeEventListener("mousemove", handleMouseMove);
      dock.removeEventListener("mouseleave", resetIcons);
    };
  }, []);

  const toggleApp = ({ id, canOpen }) => {
    if (!canOpen) return;
    const current = windows[id];
    if (current?.isOpen && !current?.isMinimized) {
      closeWindow(id);
    } else {
      openWindow(id);
    }
  };

  return (
    <section id="dock" aria-label="Application dock">
      <div ref={dockRef} className="dock-container">
        {dockApps.map(({ id, name, icon, canOpen }) => {
          const isOpen = windows[id]?.isOpen;
          return (
            <div key={id} className="relative flex flex-col items-center justify-center">
              <button
                type="button"
                className="dock-icon"
                aria-label={name}
                data-tooltip-id="dock-tooltip"
                data-tooltip-content={name}
                data-tooltip-delay-show={150}
                onClick={() => toggleApp({ id, canOpen })}
              >
                <img
                  src={`/images/${icon}`}
                  alt=""
                  loading="lazy"
                  className={canOpen ? "" : "opacity-60"}
                />
              </button>
              {isOpen && <span className="w-1.5 h-1.5 rounded-full bg-white mt-0.5" aria-hidden="true" />}
            </div>
          );
        })}
        <Tooltip id="dock-tooltip" place="top" className="tooltip" />
      </div>
    </section>
  );
};

export default Dock;
