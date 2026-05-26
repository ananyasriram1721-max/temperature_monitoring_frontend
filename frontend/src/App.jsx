import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const res = await fetch(
        "https://your-app.onrender.com/api/v1/history"
      );

      if (!res.ok) throw new Error(`HTTP error ${res.status}`);

      const json = await res.json();

      if (Array.isArray(json)) {
        setData([...json].reverse());
      } else {
        setData([]);
      }
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const run = async () => {
      if (!isMounted) return;
      await fetchData();
    };

    run(); // ✅ initial fetch without direct setState in effect body

    const interval = setInterval(() => {
      fetchData();
    }, 3000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h2>IoT Live Dashboard</h2>

      {data.length === 0 ? (
        <p>No data available</p>
      ) : (
        data.slice(0, 10).map((d, i) => (
          <div key={i} style={{ marginBottom: 10 }}>
            <b>Temp:</b> {d.temperature} °C |{" "}
            <b>Humidity:</b> {d.humidity}% |{" "}
            <b>IR:</b> {d.ir_detected ? "Detected" : "Clear"}
          </div>
        ))
      )}
    </div>
  );
}

export default App;