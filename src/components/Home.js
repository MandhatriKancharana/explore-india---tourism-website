import React from "react";

function Home() {
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Explore India</h1>

      <img
        src="/images/india.jpg"
        alt="India Tourism"
        width="80%"
        style={{ marginTop: "20px", borderRadius: "10px" }}
      />

      <p style={{ marginTop: "20px", fontSize: "18px" }}>
        Welcome to Explore India tourism website.
      </p>
      <p>
        Discover famous destinations and plan your trip across the beautiful country of India.
      </p>
    </div>
  );
}

export default Home;