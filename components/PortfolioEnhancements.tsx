"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const resumeUrl = "/Nipuna%20Mahakur.pdf";
const linkedinUrl = "https://www.linkedin.com/in/nipuna-mahakur-f19022006";
const leetcodeUrl = "https://leetcode.com/u/NipunaCodes/";

export function PortfolioEnhancements() {
  const [resumeOpen, setResumeOpen] = useState(false);

  function openFullResume() { window.open(resumeUrl, "_blank", "noopener,noreferrer"); }
  async function downloadResume() {
    const response = await fetch(resumeUrl);
    if (!response.ok) throw new Error("Unable to download resume");
    const fileUrl = URL.createObjectURL(await response.blob());
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = "Nipuna-Mahakur-Resume.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(fileUrl), 1000);
  }

  useEffect(() => {
    const openResume = (event: MouseEvent) => {
      const link = (event.target as Element).closest(`a[href="${resumeUrl}"]`);
      if (!link || link.closest(".resume-modal")) return;
      event.preventDefault();
      setResumeOpen(true);
    };
    document.addEventListener("click", openResume);

    const links = document.querySelector(".footer-links");
    if (links && !links.querySelector("[data-linkedin]")) {
      const linkedin = document.createElement("a");
      linkedin.href = linkedinUrl;
      linkedin.target = "_blank";
      linkedin.rel = "noreferrer";
      linkedin.dataset.linkedin = "true";
      linkedin.textContent = "LinkedIn";
      links.insertBefore(linkedin, links.querySelector('a[href^="mailto:"]'));

      const leetcode = document.createElement("a");
      leetcode.href = leetcodeUrl;
      leetcode.target = "_blank";
      leetcode.rel = "noreferrer";
      leetcode.dataset.leetcode = "true";
      leetcode.textContent = "LeetCode";
      links.insertBefore(leetcode, links.querySelector('a[href^="mailto:"]'));
    }

    const heroActions = document.querySelector(".hero-actions");
    if (heroActions && !heroActions.querySelector("[data-hero-linkedin]")) {
      const linkedin = document.createElement("a");
      linkedin.href = linkedinUrl;
      linkedin.target = "_blank";
      linkedin.rel = "noreferrer";
      linkedin.dataset.heroLinkedin = "true";
      linkedin.className = "ghost-cta";
      linkedin.textContent = "LinkedIn ↗";
      heroActions.appendChild(linkedin);
    }

    const heroEyebrow = document.querySelector(".hero-eyebrow");
    if (heroEyebrow) heroEyebrow.textContent = "Odisha University of Technology and Research · B.Tech CSE · 2024–2028 · CGPA 9.27";

    const wordmark = document.querySelector(".wordmark");
    if (wordmark) wordmark.textContent = "Code & Coffee";

    return () => document.removeEventListener("click", openResume);
  }, []);

  if (!resumeOpen) return null;
  return <motion.div className="resume-modal" role="dialog" aria-modal="true" aria-label="Resume preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setResumeOpen(false)}>
    <motion.div className="resume-dialog" initial={{ opacity: 0, y: 24, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} onClick={event => event.stopPropagation()}>
      <div className="resume-modal-header"><div><p className="section-label">Resume</p><h3>Nipuna Mahakur</h3></div><button className="modal-close" onClick={() => setResumeOpen(false)} aria-label="Close resume preview">×</button></div>
      <iframe className="resume-preview" src={resumeUrl} title="Nipuna Mahakur resume" />
      <div className="resume-modal-actions"><button className="ghost-cta" onClick={openFullResume}>Open full screen</button><button className="filled-cta" onClick={downloadResume}>Download resume</button></div>
    </motion.div>
  </motion.div>;
}
