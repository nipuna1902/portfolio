"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export function ProfileFrame() {
  const [photoAvailable, setPhotoAvailable] = useState(true);

  return <motion.figure className="profile-frame" initial={{ opacity: 0, y: 24, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: .65, delay: .15 }} whileHover={{ y: -7, rotate: -1 }}>
    <div className="frame-corner corner-top">01</div>
    <div className="frame-corner corner-bottom">NM</div>
    <div className="frame-glow" aria-hidden="true" />
    <div className="photo-window">
      {photoAvailable ? <img src="/nipuna-portrait.jpg" alt="Nipuna Mahakur" onError={() => setPhotoAvailable(false)} /> : <div className="photo-placeholder"><span>NM</span><small>Your photo<br />goes here</small></div>}
    </div>
    <motion.span className="frame-sticker sticker-one" animate={{ rotate: [-8, 5, -8] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>FULL STACK</motion.span>
    <motion.span className="frame-sticker sticker-two" animate={{ y: [0, -7, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}>✦</motion.span>
    <figcaption><span>Software Engineer</span><i>Scroll to explore</i></figcaption>
  </motion.figure>;
}
