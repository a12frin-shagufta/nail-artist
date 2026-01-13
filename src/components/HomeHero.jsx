// HomeHero.jsx — Light Pastel & White Cozy Theme
import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaInstagram } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";
import { FiMapPin, FiPlay, FiPause, FiCamera } from "react-icons/fi";

export default function HomeHero() {
  const stories = [
    { id: 1, video: "/video/nail1.mp4", duration: 8000, preview: "https://i.pinimg.com/736x/3e/fc/b9/3efcb913c3839cb997c628ae66644d51.jpg", title: "Runway — Dubai" },
    // { id: 2, video: "/video/nail.mp4", duration: 7000, preview: "https://i.pinimg.com/736x/33/be/eb/33beeb5d76b78e3357bf767686f62e91.jpg", title: "Editorial — Muscat" },
  ];

  const [idx, setIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef(null);
  const active = stories[idx];

  useEffect(() => {
    if (!videoRef.current) return;
    const handleError = () => setVideoError(true);
    videoRef.current.addEventListener("error", handleError);
    return () => videoRef.current?.removeEventListener("error", handleError);
  }, [idx]);

  useEffect(() => {
    if (!playing || videoError) return;
    const t = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setIdx((i) => (i + 1) % stories.length);
          return 0;
        }
        return p + 100 / (active.duration / 100);
      });
    }, 100);
    return () => clearInterval(t);
  }, [playing, videoError, active.duration, stories.length]);

  const next = () => { setVideoError(false); setProgress(0); setIdx((i) => (i + 1) % stories.length); };
  const prev = () => { setVideoError(false); setProgress(0); setIdx((i) => (i - 1 + stories.length) % stories.length); };
  const pick = (i) => { setVideoError(false); setProgress(0); setIdx(i); setPlaying(true); };

  return (
    <section className="relative min-h-[92vh] grid lg:grid-cols-2 gap-10 items-center px-4 sm:px-8 pt-10 bg-gradient-to-br from-[#fefefe] via-[#faf6ff] to-[#fff9f0] text-[#3a3a3a]">
      {/* LEFT: info */}
      <div className="text-center lg:text-left relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#ffd6e7] to-[#c1f0ff] text-[#5a5a5a] text-xs tracking-wide shadow-sm"
        >
          <span className="text-lg">🇮🇳</span> Nail artist • Pearl Finish • Custom Nails 
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="mt-6 text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-[#4a4a4a]"
        >
          PEARL NAIL SALON <span className="font-medium text-[#ff9bc9]">& ACADEMY💅</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15, duration: 0.6 }}
          className="mt-5 text-lg max-w-xl mx-auto lg:mx-0 text-[#777777] leading-relaxed"
        >
          💅 Lorem ipsum dolor sit amet, consectetur adipisicing elit. Autem ipsum esse quo, hic consequuntur totam necessitatibus quibusdam illum magni quo eveniet quas.
        </motion.p>

        {/* Locations */}
        <motion.div
          initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.5 }}
          className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-sm"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-[#e6e6e6] text-[#666666] shadow-sm">
            <FiMapPin className="text-[#ff9bc9]" /> Mohali, India 600099
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-[#e6e6e6] text-[#666666] shadow-sm">
            <FiCamera className="text-[#ff9bc9]" /> Currently booking SS'26
          </span>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.6 }}
          className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
        >
          <a
            href="#portfolio"
            className="px-8 py-3.5 rounded-lg font-medium bg-gradient-to-r from-[#ffb8d9] to-[#ff9bc9] text-white hover:from-[#ffa5cc] hover:to-[#ff88bc] transition-all duration-300 shadow-md hover:shadow-lg"
          >
            View Portfolio
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-lg font-medium text-[#777777] bg-white border-2 border-[#ffd6e7] hover:bg-[#fff5f9] hover:border-[#ff9bc9] hover:text-[#ff9bc9] transition-all duration-300 shadow-sm hover:shadow-md"
          >
            Book a Shoot
          </a>
        </motion.div>

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.5 }}
          className="mt-7 flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start"
        >
          <a
            href="https://www.instagram.com/Oman_Model_mahi"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur-sm border border-[#ffd6e7] px-4 py-2 text-sm hover:bg-gradient-to-r hover:from-[#ffd6e7] hover:to-[#e8f7ff] transition-all duration-300 text-[#777777] hover:text-[#ff9bc9] shadow-sm hover:shadow-md"
          >
            <FaInstagram className="text-[#ff9bc9]" /> <span>@pearlnailsalon_mohali</span>
          </a>
        </motion.div>
      </div>

      {/* RIGHT: Video viewer */}
      <div className="lg:justify-self-end w-full max-w-md mx-auto">
        <div className="relative rounded-3xl overflow-hidden aspect-[9/16] bg-gradient-to-br from-white to-[#fff9f0] border-2 border-[#ffd6e7] shadow-xl">
          {/* Progress bars */}
          <div className="absolute top-5 left-0 right-0 flex gap-2 px-5 z-10">
            {stories.map((s, i) => (
              <div key={s.id} className="h-1.5 bg-[#e6e6e6]/70 rounded-full flex-1 overflow-hidden">
                <AnimatePresence>
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#ffb8d9] to-[#ff9bc9]"
                    initial={{ width: 0 }}
                    animate={{ width: i === idx ? `${progress}%` : i < idx ? "100%" : "0%" }}
                    exit={{ width: 0 }}
                    transition={{ duration: 0.1 }}
                  />
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Video / fallback */}
          <div className="relative w-full h-full flex items-center justify-center">
            {videoError ? (
              <img src={active.preview} alt={active.title || "Portfolio clip"} className="w-full h-full object-cover opacity-90" />
            ) : (
              <video
                key={active.id}
                ref={videoRef}
                src={active.video}
                autoPlay={playing}
                muted
                playsInline
                onEnded={next}
                onError={() => setVideoError(true)}
                className="w-full h-full object-cover"
              />
            )}
            <button onClick={prev} className="absolute left-0 top-0 h-full w-1/2" />
            <button onClick={next} className="absolute right-0 top-0 h-full w-1/2" />
            <button
              onClick={() => setPlaying((p) => !p)}
              className="absolute bottom-16 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-[#ffb8d9] to-[#ff9bc9] text-white hover:from-[#ffa5cc] hover:to-[#ff88bc] transition-all duration-300 shadow-md"
            >
              {playing ? <FiPause /> : <FiPlay />}
            </button>
            {active.title && (
              <div className="absolute bottom-4 left-4 right-4 z-10">
                <div className="inline-block px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm text-[#777777] text-xs border border-[#ffd6e7] shadow-sm">
                  {active.title}
                </div>
              </div>
            )}
          </div>

          {/* Thumbnails */}
          <div className="absolute top-9 left-0 right-0 flex justify-center gap-3 z-10">
            {stories.map((s, i) => (
              <button
                key={s.id}
                onClick={() => pick(i)}
                className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all duration-300 ${i === idx ? "border-[#ff9bc9] shadow-md" : "border-white/50 hover:border-[#ffd6e7]"}`}
              >
                <img src={s.preview} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}