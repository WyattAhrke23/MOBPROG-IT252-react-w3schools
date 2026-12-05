import { useState, useTransition } from "react";
import ProjectCard from "../components/ProjectCard";
import Modal from "../components/Modal";

const PROJECTS = [
  { id: 1, title: "JSX Intro", desc: "First React exercise", tag: "basics" },
  { id: 2, title: "Components", desc: "Reusable components", tag: "basics" },
  { id: 3, title: "Hooks", desc: "useState and useEffect", tag: "hooks" },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [isPending, startTransition] = useTransition();
  const shown = PROJECTS.filter((p) => filter === "all" || p.tag === filter);

  return (
    <div className="container">
      <h1>Projects</h1>
      {["all", "basics", "hooks"].map((t) => (
        <button key={t} onClick={() => startTransition(() => setFilter(t))}>{t}</button>
      ))}
      {isPending && <span> updating…</span>}
      <div className="grid">
        {shown.map((p) => (
          <ProjectCard key={p.id} {...p} onOpen={() => setSelected(p)} />
        ))}
      </div>
      <Modal open={!!selected} onClose={() => setSelected(null)}>
        <h2>{selected?.title}</h2>
        <p>{selected?.desc}</p>
      </Modal>
    </div>
  );
}