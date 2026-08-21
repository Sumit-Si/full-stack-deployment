import { useEffect } from "react";
import "./App.css";
import { useState } from "react";

function App() {

  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:4000/api/message")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((error) => console.error("Error fetching message: ", error));
  }, []);

  return (
    <>
      <h1>Welcome to client frontend</h1>
      <p>data {message}</p>
    </>
  );
}

export default App;
