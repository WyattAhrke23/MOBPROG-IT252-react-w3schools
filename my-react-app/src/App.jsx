// App.jsx
import Card from "./Card";

function App() {
  return (
    <>
      <Card title="Profile">
        <p>Name: Your Name</p>
        <button>Follow</button>
      </Card>
      <Card title="About">
        <p>Anything nested between the tags becomes props.children.</p>
      </Card>
    </>
  );
}
export default App;