import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Tooltip } from "react-tooltip";

import { dockApps } from "../src/constants/index.js";


// Register GSAP React plugin (important for React + StrictMode)
gsap.registerPlugin(useGSAP);

const Dock = () => {
    // Reference to the dock container
    const dockRef = useRef(null);

    /**
     * GSAP-powered hover interaction
     * Creates a macOS-style magnifying dock effect
     */
    useGSAP(() => {
        const dock = dockRef.current;
        if (!dock) return;

        // Select all dock icons
        const icons = dock.querySelectorAll(".dock-icon");

        /**
         * Animate icons based on mouse distance
         */
        const animateIcons = (mouseX) => {
            const { left } = dock.getBoundingClientRect();

            icons.forEach((icon) => {
                const { left: iconLeft, width } = icon.getBoundingClientRect();
                const iconCenter = iconLeft - left + width / 2;
                const distance = Math.abs(mouseX - iconCenter);

                // Smooth Gaussian falloff
                const intensity = Math.exp(-(distance ** 2.5) / 15000);

                gsap.to(icon, {
                    scale: 1 + 0.25 * intensity,
                    y: -15 * intensity,
                    duration: 0.2,
                    ease: "power1.out",
                });
            });
        };

        /**
         * Mouse move handler
         */
        const handleMouseMove = (event) => {
            const { left } = dock.getBoundingClientRect();
            animateIcons(event.clientX - left);
        };

        /**
         * Reset icons when mouse leaves dock
         */
        const resetIcons = () => {
            icons.forEach((icon) => {
                gsap.to(icon, {
                    scale: 1,
                    y: 0,
                    duration: 0.3,
                    ease: "power1.out",
                });
            });
        };

        // Attach event listeners
        dock.addEventListener("mousemove", handleMouseMove);
        dock.addEventListener("mouseleave", resetIcons);

        // Cleanup on unmount
        return () => {
            dock.removeEventListener("mousemove", handleMouseMove);
            dock.removeEventListener("mouseleave", resetIcons);
        };
    }, []);

    /**
     * App click handler (stub for now)
     */
    const toggleApp = ({ id, canOpen }) => {
        if (!canOpen) return;
        console.log("Opening app:", id);
    };

    return (
        <section id="dock">
            <div ref={dockRef} className="dock-container">
                {dockApps.map(({ id, name, icon, canOpen }) => (
                    <div key={id} className="relative flex justify-center">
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
                                alt={name}
                                loading="lazy"
                                className={canOpen ? "" : "opacity-60"}
                            />
                        </button>
                    </div>
                ))}

                {/* Tooltip provider */}
                <Tooltip id="dock-tooltip" place="top" className="tooltip" />
            </div>
        </section>
    );
};

export default Dock;
