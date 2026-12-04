// src/Card.jsx
function Card({ title, children }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 16, borderRadius: 8 }}>
      <h3>{title}</h3>
      {children}
    </div>
  );
}
export default Card;