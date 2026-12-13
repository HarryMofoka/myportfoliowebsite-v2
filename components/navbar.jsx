import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { navIcons, navLinks } from "#constants";
import { useWindowStore } from "#store/windowStore.jsx";

const ICON_ACTIONS = {
  1: { label: "Network status (online)", action: "terminal" },
  2: { label: "Search articles & repositories", action: "safari" },
  3: { label: "About Harry Mofoka", action: "contact" },
  4: { label: "Toggle dark/light window theme", action: "theme" },
};

const Navbar = () => {
  const { openWindow, toggleDarkTheme } = useWindowStore();
  const [now, setNow] = useState(() => dayjs());

  useEffect(() => {
    const id = setInterval(() => setNow(dayjs()), 1000);
    return () => clearInterval(id);
  }, []);

  const handleIconClick = (id) => {
    const cfg = ICON_ACTIONS[id];
    if (!cfg) return;
    if (cfg.action === "theme") toggleDarkTheme();
    else openWindow(cfg.action);
  };

  return (
    <nav aria-label="macOS menu bar">
      <div>
        <img src="/images/logo.svg" alt="Harry Mofoka portfolio logo" />
        <p className="font-bold">Harry&apos;s Portfolio</p>

        <ul>
          {navLinks.map(({ id, name, type }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => openWindow(type)}
                className="text-sm cursor-pointer hover:underline bg-transparent border-0 p-0"
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <ul>
          {navIcons.map(({ id, img }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => handleIconClick(id)}
                aria-label={ICON_ACTIONS[id]?.label || `Menu action ${id}`}
                className="icon bg-transparent border-0 cursor-pointer"
              >
                <img src={img} alt="" className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>

        <time dateTime={now.toISOString()}>{now.format("ddd MMM D h:mm A")}</time>
      </div>
    </nav>
  );
};

export default Navbar;
