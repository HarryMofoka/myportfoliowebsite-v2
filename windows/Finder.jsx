import { useState } from "react";
import { locations } from "#constants";
import { useWindowStore } from "#store/windowStore.jsx";
import { WindowShell } from "#hoc/WindowWrapper.jsx";

export function Finder() {
  const { openWindow } = useWindowStore();
  const [activeLoc, setActiveLoc] = useState(locations.work);
  const [activeFolder, setActiveFolder] = useState(null);

  const items = activeFolder ? activeFolder.children : activeLoc.children;

  const handleOpenItem = (item) => {
    if (item.kind === "folder") {
      setActiveFolder(item);
      return;
    }
    if (item.fileType === "url" && item.href) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }
    if (item.fileType === "pdf") {
      openWindow("resume");
      return;
    }
    if (item.fileType === "txt") {
      openWindow("txtfile", item);
      return;
    }
    if (item.fileType === "img") {
      openWindow("imgfile", item);
    }
  };

  return (
    <WindowShell windowKey="finder" title="Portfolio Finder — Harry Mofoka">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 min-h-[340px]">
        <aside className="sm:col-span-4 border-r border-gray-200/60 pr-3 space-y-2">
          <p className="text-xs uppercase font-semibold opacity-60 px-2">Favorites</p>
          {Object.values(locations).map((loc) => (
            <button
              key={loc.type}
              type="button"
              onClick={() => {
                setActiveLoc(loc);
                setActiveFolder(null);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-left cursor-pointer ${
                activeLoc.type === loc.type ? "bg-blue-500/15 text-blue-600 font-semibold" : "hover:bg-gray-500/10"
              }`}
            >
              <img src={loc.icon} alt="" className="w-4 h-4" />
              <span>{loc.name}</span>
            </button>
          ))}
        </aside>

        <div className="sm:col-span-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold">
              {activeFolder ? `${activeLoc.name} / ${activeFolder.name}` : activeLoc.name}
            </h3>
            {activeFolder && (
              <button
                type="button"
                onClick={() => setActiveFolder(null)}
                className="text-xs text-blue-600 hover:underline cursor-pointer"
              >
                ← Back
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleOpenItem(item)}
                className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-blue-500/10 transition-colors text-center cursor-pointer"
              >
                <img src={item.icon} alt={item.name} className="w-12 h-12 object-contain" />
                <span className="text-xs font-medium line-clamp-2">{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </WindowShell>
  );
}
