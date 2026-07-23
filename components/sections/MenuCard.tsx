"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { projects } from "@/lib/data";
import { ProjectPreview } from "@/components/sections/ProjectPreview";

type Project = (typeof projects)[number];
export function MenuCard({ project, notify }: { project: Project; notify: (message: string) => void }) {
  const [ordered, setOrdered] = useState(false);
  function order() { setOrdered(value => !value); notify(ordered ? "PROJECT BRIEF CLOSED" : "PROJECT BRIEF OPENED"); }
  return <article className="menu-card" id={project.id}><div className="drink-illustration"><ProjectPreview project={project} /></div><div className="menu-details"><p className="hand-note">{project.blend}</p><h3>{project.name}</h3><p className="menu-tagline">{project.tagline}</p><p className="menu-copy">{project.copy}</p><div className="ingredients">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><button className="order-button" onClick={order}>VIEW DETAILS <span>↓</span></button></div><AnimatePresence>{ordered && <motion.div className="receipt" initial={{ height:0, opacity:0 }} animate={{ height:"auto", opacity:1 }} exit={{ height:0, opacity:0 }} transition={{ type:"spring", bounce:.18, duration:.6 }}><p>NIPUNA MAHAKUR · PROJECT BRIEF</p><p>{project.name.toUpperCase()} ...... BUILT</p>{project.receipt.map(line => <p key={line}>• {line}</p>)}<p className="receipt-total">STATUS: PRODUCTION READY</p><div><a onClick={() => notify("REPOSITORY OPENED")} href={project.repo}>VIEW REPO ↗</a>{"demo" in project && <a href={project.demo}>LIVE DEMO ↗</a>}</div></motion.div>}</AnimatePresence></article>;
}
