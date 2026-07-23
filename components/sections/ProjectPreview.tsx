import { projects } from "@/lib/data";

type Project = (typeof projects)[number];

export function ProjectPreview({ project }: { project: Project }) {
  const snapshot = project.id === "docly"
    ? { title: "Collaborate in real time.", details: ["Socket.IO room sync", "Redis Pub/Sub", "HTTP 409 conflict handling"] }
    : project.id === "tokenguard"
      ? { title: "Clearer AI spend.", details: ["5 audit dimensions", "Financial values stay in code", "Supabase · Gemini · Resend"] }
      : project.id === "codna"
        ? { title: "Decode the codebase.", details: ["AI software intelligence", "Next.js + Turborepo", "Source, history, and docs"] }
      : { title: "Better group buying.", details: ["Vendor group orders", "Bulk ordering and delivery", "JWT-authenticated flows"] };

  return <div className="project-preview concept-preview">
    <div className="browser-bar"><span /><span /><span /><p>{project.name.toLowerCase()}.app</p></div>
    <div className="preview-content"><p>{project.name}</p><h4>{snapshot.title}</h4><div>{snapshot.details.map(detail => <span key={detail}>{detail}</span>)}</div><small>Project snapshot</small></div>
    <a className="preview-link" href={project.repo}>View source ↗</a>
  </div>;
}
