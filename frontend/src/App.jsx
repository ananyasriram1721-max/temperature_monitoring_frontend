import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    const res = await fetch(
      "https://your-app.onrender.com/api/v1/history"
    );
    const json = await res.json();
    setData(json.reverse());
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>IoT Live Dashboard</h2>

      {data.slice(0, 10).map((d, i) => (
        <div key={i} style={{ marginBottom: 10 }}>
          <b>Temp:</b> {d.temperature} °C |{" "}
          <b>Humidity:</b> {d.humidity}% |{" "}
          <b>IR:</b> {d.ir_detected ? "Detected" : "Clear"}
        </div>
      ))}
    </div>
  );
}

export default App;