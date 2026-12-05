export default function ProjectCard({ title, desc, onOpen }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <p>{desc}</p>
      <button onClick={onOpen}>Details</button>
    </article>
  );
}