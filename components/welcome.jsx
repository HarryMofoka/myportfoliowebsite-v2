import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// Register GSAP React plugin (recommended)
gsap.registerPlugin(useGSAP);

/**
 * Font weight configuration for different text types
 */
const FONT_WEIGHTS = {
    subtitle: { min: 100, max: 400, default: 100 },
    title: { min: 400, max: 900, default: 400 }
};

/**
 * Splits text into individual <span> elements
 * so each character can be animated independently
 */
const renderText = (text, className, baseWeight = 400) => {
    return [...text].map((char, index) => (
        <span
            key={index}
            className={className}
            style={{
                fontVariationSettings: `'wght' ${baseWeight}`
            }}
        >
      {/* Preserve spaces */}
            {char === " " ? "\u00A0" : char}
    </span>
    ));
};

/**
 * Sets up hover animation logic for variable font text
 */
const setupTextHover = (container, type) => {
    if (!container) return;

    const letters = container.querySelectorAll("span");
    const { min, max, default: base } = FONT_WEIGHTS[type];

    /**
     * Animate a single letter to a specific font weight
     */
    const animateLetter = (letter, weight, duration = 0.25) => {
        return gsap.to(letter, {
            duration,
            ease: "power2.out",
            fontVariationSettings: `'wght' ${weight}`
        });
    };

    /**
     * On mouse move, calculate distance to each letter
     * and adjust font weight based on proximity
     */
    const handleMouseMove = (event) => {
        const { left } = container.getBoundingClientRect();
        const mouseX = event.clientX - left;

        letters.forEach((letter) => {
            const { left: letterLeft, width } = letter.getBoundingClientRect();
            const letterCenter = letterLeft - left + width / 2;

            const distance = Math.abs(mouseX - letterCenter);

            // Gaussian-like falloff for smooth effect
            const intensity = Math.exp(-(distance ** 2) / 15000);

            animateLetter(
                letter,
                min + (max - min) * intensity
            );
        });
    };

    /**
     * Reset all letters to base weight on mouse leave
     */
    const handleMouseLeave = () => {
        letters.forEach((letter) => {
            animateLetter(letter, base, 0.3);
        });
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    // Cleanup (important for React)
    return () => {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
    };
};

const Welcome = () => {
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);

    /**
     * Initialize GSAP hover effects once component mounts
     */
    useGSAP(() => {
        const cleanupTitle = setupTextHover(titleRef.current, "title");
        const cleanupSubtitle = setupTextHover(subtitleRef.current, "subtitle");

        return () => {
            cleanupTitle?.();
            cleanupSubtitle?.();
        };
    }, []);

    return (
        <section id="welcome">
            <p ref={subtitleRef}>
                {renderText(
                    "Hi there! I am Harry Mofoka. Welcome to my",
                    "text-3xl font-georama",
                    100
                )}
            </p>

            <h1 ref={titleRef} className="mt-7">
                {renderText(
                    "portfolio",
                    "text-9xl italic font-georama",
                    400
                )}
            </h1>

            <div className="small-screen">
                <p>This portfolio is designed for desktop/tablet screens</p>
            </div>
        </section>
    );
};

export default Welcome;
