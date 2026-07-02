"use client";

export default function Home() {
  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: "#0D1B2A", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: 52, fontWeight: 900, color: "#FFFFFF" }}>
          Casa<span style={{ color: "#3ABFBF" }}>NX</span>
        </h1>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 18, marginTop: 12 }}>
          Tu próxima casa empieza aquí.
        </p>
        <p style={{ color: "#3ABFBF", fontSize: 14, marginTop: 8 }}>
          Asunción · Paraguay
        </p>
      </div>
    </div>
  );
}
