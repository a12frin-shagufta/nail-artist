// Performance.jsx
import React, { useMemo, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const items = [
  // type: "video" needs both src (video) & preview (image); "image" only needs src
  {
    id: 1,
    title: "Swan Excerpt",
    category: "Classical",
    type: "video",
    src: "./video/v1.mp4",
    preview: "./images/img1.jpg",
    year: "2024",
    
  },
  {
    id: 2,
    title: "Nutcracker Rehearsal",
    category: "Rehearsal",
    type: "video",
    src: "/video/sam1.mov", // consider mp4 for wider support
    preview: "./images/img2.jpg",
    year: "2023",
  },
 ,
  {
    id: 3,
    title: "Grand Jeté",
    category: "Classical",
    type: "video",
    src: "./video/get.mp4",
    preview: "./images/img4.jpg",
    year: "2024",
  },
  
];

const categories = ["All", "Classical",  "Rehearsal"];

export default function Performance() {
  const [active, setActive] = useState("All");
  const [open, setOpen] = useState(null); // item or null

  const filtered = useMemo(
    () => (active === "All" ? items : items.filter((i) => i.category === active)),
    [active]
  );

  // close on ESC
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="performance" className="relative px-6 py-24">
      {/* soft pastel wash */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(800px 500px at 10% 10%, rgba(255,255,255,0.6), transparent 60%), radial-gradient(600px 420px at 90% 20%, rgba(255,255,255,0.45), transparent 60%)",
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-light text-slate-900">
              Performances
            </h2>
            <p className="text-slate-600">
              Curated moments — {filtered.length} selection{filtered.length > 1 ? "s" : ""}
            </p>
          </div>

          {/* filter chips */}
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => {
              const activeChip = c === active;
              return (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`px-3 py-1.5 rounded-full text-sm border transition-all ${
                    activeChip
                      ? "bg-white/80 text-slate-900 border-white/70 shadow"
                      : "bg-white/50 text-slate-700 border-white/50 hover:bg-white/70"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>

        {/* grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((item, i) => (
            <Card key={item.id} item={item} index={i} onOpen={() => setOpen(item)} />
          ))}
        </motion.div>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {open && (
          <Lightbox item={open} onClose={() => setOpen(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

function Card({ item, index, onOpen }) {
  const videoRef = useRef(null);
  const reduceMotion = false; // keep simple; can hook into prefers-reduced-motion if needed

  // hover video preview
  const onEnter = () => {
    if (item.type === "video" && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };
  const onLeave = () => {
    if (item.type === "video" && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0, transition: { delay: index * 0.05, duration: 0.5 } }}
      className="group relative rounded-2xl overflow-hidden border border-white/70 bg-white/60 backdrop-blur-xl shadow-2xl"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {/* gradient edge glow */}
      <div
        className="absolute -inset-[1px] rounded-2xl pointer-events-none -z-10"
        style={{
          background:
            "linear-gradient(135deg,#FADADD 0%,#CDB4DB 35%,#B5EAD7 65%,#A2D2FF 100%)",
          filter: "blur(10px)",
          opacity: 0.25,
        }}
      />

      {/* media */}
      <button
        onClick={onOpen}
        className="block text-left w-full"
        aria-label={`Open ${item.title}`}
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          {/* image fallback */}
          <img
            src={item.type === "image" ? item.src : item.preview}
            alt={item.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />

          {/* video hover preview */}
          {item.type === "video" && (
            <>
              <video
                ref={videoRef}
                src={item.src}
                muted
                playsInline
                loop
                className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              {/* play badge */}
              <div className="absolute bottom-3 left-3 px-2 py-1 rounded-md text-xs bg-black/50 text-white backdrop-blur">
                Hover preview
              </div>
            </>
          )}

          {/* category chip */}
          <div className="absolute top-3 left-3 px-2 py-1 rounded-md text-xs bg-white/80 border border-white/70 text-slate-800">
            {item.category}
          </div>
        </div>

        {/* meta */}
        <div className="p-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-slate-900 text-[15px] font-medium truncate">{item.title}</h3>
            <span className="text-xs text-slate-500">{item.year}</span>
          </div>
          <p className="text-sm text-slate-600 mt-1 line-clamp-2">
            {item.category === "Classical" && "Clean lines and classical phrasing."}
            {item.category === "Contemporary" && "Soft palettes with modern motifs."}
            {item.category === "Rehearsal" && "Process shots from the studio."}
          </p>
        </div>
      </button>
    </motion.article>
  );
}

function Lightbox({ item, onClose }) {
  // close on backdrop click
  const onBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <motion.div
      className="fixed inset-0 z-[1000] bg-black/70 backdrop-blur-sm grid place-items-center p-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onMouseDown={onBackdrop}
    >
      <motion.div
        className="relative w-full max-w-3xl rounded-2xl overflow-hidden border border-white/70 bg-black/30"
        initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        {/* media */}
        <div className="relative bg-black">
          {item.type === "video" ? (
            <video
              src={item.src}
              autoPlay
              controls
              playsInline
              className="w-full h-auto max-h-[80vh] object-contain"
            />
          ) : (
            <img
              src={item.src}
              alt={item.title}
              className="w-full h-auto max-h-[80vh] object-contain"
            />
          )}
        </div>

        {/* top bar */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-3">
          <div className="px-2 py-1 rounded-md text-xs bg-white/80 border border-white/70 text-slate-800">
            {item.category} • {item.year}
          </div>
          <button
            onClick={onClose}
            className="rounded-md bg-white/80 hover:bg-white px-3 py-1 text-sm text-slate-900 border border-white/70"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
