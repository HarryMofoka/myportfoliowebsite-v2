import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useWindowStore } from "#store/windowStore.jsx";

gsap.registerPlugin(useGSAP);

const FONT_WEIGHTS = {
  subtitle: { min: 100, max: 400, default: 100 },
  title: { min: 400, max: 900, default: 400 },
};

const renderText = (text, className, baseWeight = 400) => {
  return [...text].map((char, index) => (
    <span
      key={index}
      aria-hidden="true"
      className={className}
      style={{ fontVariationSettings: `'wght' ${baseWeight}` }}
    >
      {char === " " ? "\u00A0" : char}
    </span>
  ));
};

const setupTextHover = (container, type) => {
  if (!container) return;
  const letters = container.querySelectorAll("span");
  const { min, max, default: base } = FONT_WEIGHTS[type];

  const animateLetter = (letter, weight, duration = 0.25) =>
    gsap.to(letter, { duration, ease: "power2.out", fontVariationSettings: `'wght' ${weight}` });

  const handleMouseMove = (event) => {
    const { left } = container.getBoundingClientRect();
    const mouseX = event.clientX - left;
    letters.forEach((letter) => {
      const { left: letterLeft, width } = letter.getBoundingClientRect();
      const distance = Math.abs(mouseX - (letterLeft - left + width / 2));
      const intensity = Math.exp(-(distance ** 2) / 15000);
      animateLetter(letter, min + (max - min) * intensity);
    });
  };

  const handleMouseLeave = () => {
    letters.forEach((letter) => animateLetter(letter, base, 0.3));
  };

  container.addEventListener("mousemove", handleMouseMove);
  container.addEventListener("mouseleave", handleMouseLeave);
  return () => {
    container.removeEventListener("mousemove", handleMouseMove);
    container.removeEventListener("mouseleave", handleMouseLeave);
  };
};

const Welcome = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const { openWindow } = useWindowStore();

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cleanupTitle = setupTextHover(titleRef.current, "title");
    const cleanupSubtitle = setupTextHover(subtitleRef.current, "subtitle");
    return () => {
      cleanupTitle?.();
      cleanupSubtitle?.();
    };
  }, []);

  return (
    <section id="welcome">
      <p
        ref={subtitleRef}
        aria-label="Hi there! I am Harry Mofoka. Welcome to my"
      >
        {renderText("Hi there! I am Harry Mofoka. Welcome to my", "text-3xl font-georama", 100)}
      </p>

      <h1 ref={titleRef} className="mt-7" aria-label="portfolio">
        {renderText("portfolio", "text-9xl italic font-georama", 400)}
      </h1>

      {/* Responsive mobile launcher instead of a dead-end warning */}
      <div className="sm:hidden mt-8 flex flex-wrap justify-center gap-3 px-4">
        {[
          { key: "finder", label: "Projects" },
          { key: "terminal", label: "Skills" },
          { key: "safari", label: "Articles" },
          { key: "resume", label: "Resume" },
          { key: "contact", label: "Contact" },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => openWindow(item.key)}
            className="px-4 py-2 rounded-xl bg-white/85 text-slate-900 text-sm font-semibold shadow-md cursor-pointer"
          >
            {item.label}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Welcome;
