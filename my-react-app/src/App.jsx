function App() {
  const name = "Your Name";
  const items = ["HTML", "CSS", "JavaScript"];

  return (
    <>
      <h1>Hello, {name}!</h1>
      <p>2 + 2 = {2 + 2}</p>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="note" style={{ color: "teal" }}>
        JSX uses className, not class.
      </p>
    </>
  );
}
export default App;