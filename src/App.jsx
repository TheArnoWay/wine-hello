import { useEffect, useState } from "react";

export default function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("/api/message")
      .then((res) => {
        console.log("res:", res);
        return res.json();
      })
      .then((data) => {
        console.log("data:", data);
        setMessage(data.text);
      })
      .catch((err) => {
        console.log("error:", err);
        setMessage("Could not reach the API");
      });
  }, []);

  return (
    <main>
      <h1>My Wine Cellar</h1>
      <p>{message}</p>
    </main>
  );
}
