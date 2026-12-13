import { useState } from "react";
import { blogPosts, techStack, socials, gallery } from "#constants";
import { useWindowStore } from "#store/windowStore.jsx";
import { WindowShell } from "#hoc/WindowWrapper.jsx";

export function Safari() {
  const [query, setQuery] = useState("");
  const filtered = blogPosts.filter((p) =>
    p.title.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <WindowShell windowKey="safari" title="Safari — Engineering Notes & Repositories">
      <div className="space-y-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search engineering notes & case studies..."
          aria-label="Search articles"
          className="w-full px-3 py-2 text-sm rounded-lg border border-gray-300 text-slate-900 bg-white"
        />
        <div className="space-y-3">
          {filtered.map((post) => (
            <a
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 rounded-xl border border-gray-200/70 hover:border-blue-500 transition-colors"
            >
              <p className="text-xs opacity-60 mb-1">{post.date}</p>
              <h3 className="text-sm font-semibold text-blue-600">{post.title} ↗</h3>
              <p className="text-xs opacity-75 mt-1">{post.summary}</p>
            </a>
          ))}
        </div>
      </div>
    </WindowShell>
  );
}

export function Terminal() {
  return (
    <WindowShell windowKey="terminal" title="Terminal — Tech Stack">
      <div className="font-mono text-xs sm:text-sm space-y-4">
        <p className="text-emerald-600">
          <strong>@harry-mofoka %</strong> ls --skills --stack
        </p>
        <div className="space-y-3 border-y border-dashed border-gray-300 py-4">
          {techStack.map((group) => (
            <div key={group.category} className="grid grid-cols-1 sm:grid-cols-3 gap-1">
              <span className="font-bold text-blue-600">{group.category}</span>
              <span className="sm:col-span-2">{group.items.join(" · ")}</span>
            </div>
          ))}
        </div>
        <p className="opacity-70">✓ {techStack.length} stack categories loaded cleanly.</p>
      </div>
    </WindowShell>
  );
}

export function Contact() {
  return (
    <WindowShell windowKey="contact" title="Contact — Harry Mofoka" widthClass="w-[min(92vw,560px)]">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-bold">Let&apos;s Connect</h3>
          <p className="text-sm opacity-75">
            Based in De Deur / Johannesburg, South Africa. Open to software engineering roles and
            product collaborations.
          </p>
          <a
            href="mailto:mofokaharry@gmail.com"
            className="inline-block mt-2 text-sm font-semibold text-blue-600 hover:underline"
          >
            mofokaharry@gmail.com
          </a>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {socials.map((s) => (
            <a
              key={s.id}
              href={s.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl text-white font-semibold text-sm hover:opacity-90 transition-opacity"
              style={{ backgroundColor: s.bg }}
            >
              <img src={s.icon} alt="" className="w-5 h-5" />
              <span>{s.text}</span>
            </a>
          ))}
        </div>
      </div>
    </WindowShell>
  );
}

export function Resume() {
  return (
    <WindowShell windowKey="resume" title="Resume.pdf — Harry Mofoka">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium">Harry Mofoka — Curriculum Vitae</p>
          <a
            href="/files/resume.pdf"
            download
            className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700"
          >
            Download PDF
          </a>
        </div>
        <iframe
          src="/files/resume.pdf"
          title="Harry Mofoka Resume PDF"
          className="w-full h-[460px] rounded-lg border border-gray-200"
        />
      </div>
    </WindowShell>
  );
}

export function Photos() {
  const { openWindow } = useWindowStore();
  return (
    <WindowShell windowKey="photos" title="Gallery — Featured Snapshots">
      <div className="grid grid-cols-2 gap-4">
        {gallery.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => openWindow("imgfile", { name: item.title, imageUrl: item.img })}
            className="rounded-xl overflow-hidden border border-gray-200 text-left hover:scale-[1.01] transition-transform cursor-pointer"
          >
            <img src={item.img} alt={item.title} className="w-full h-36 object-cover" loading="lazy" />
            <p className="p-2 text-xs font-medium">{item.title}</p>
          </button>
        ))}
      </div>
    </WindowShell>
  );
}

export function TxtFile() {
  const { windows } = useWindowStore();
  const data = windows.txtfile?.data;
  if (!data) return null;

  return (
    <WindowShell windowKey="txtfile" title={data.name || "Document.txt"} widthClass="w-[min(92vw,540px)]">
      <div className="space-y-3">
        {data.subtitle && <h3 className="text-base font-bold">{data.subtitle}</h3>}
        {(data.description || []).map((para, i) => (
          <p key={i} className="text-sm leading-relaxed opacity-85">
            {para}
          </p>
        ))}
      </div>
    </WindowShell>
  );
}

export function ImgFile() {
  const { windows } = useWindowStore();
  const data = windows.imgfile?.data;
  if (!data) return null;

  return (
    <WindowShell windowKey="imgfile" title={data.name || "Preview"} widthClass="w-[min(92vw,600px)]">
      <img
        src={data.imageUrl}
        alt={data.name || "Preview"}
        className="w-full max-h-[60vh] object-contain rounded-lg"
      />
    </WindowShell>
  );
}
