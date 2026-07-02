"use client";
import { useState } from "react";

const COLORS = {
  night: "#0D1B2A",
  ink: "#1A2E42", 
  sky: "#2B7FBF",
  aqua: "#3ABFBF",
  sand: "#F5F0E8",
  clay: "#E8602C",
  white: "#FFFFFF",
  muted: "#7A8FA6",
  border: "#DDE4EC",
};

export default function CasaNX() {
  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: COLORS.sand, minHeight: "100vh" }}>
      <nav style={{ background: COLORS.night, padding: "0 24px", height: 64, display: "flex", alignItems: "center" }}>
        <span style={{ color: COLORS.white, fontWeight: 800, fontSize: 22 }}>
          Casa<span style={{ color: COLORS.aqua }}>NX</span>
        </span>
      </nav>
      <div style={{ textAlign: "center", padding: "80px 24px" }}>
        <h1 style={{ fontSize: 48, fontWeight: 900, color: COLORS.night }}>
          Tu próxima casa<br />
          <span style={{ color: COLORS.sky }}>empieza aquí.</span>
        </h1>
        <p style={{ fontSize: 18, color: COLORS.muted, marginTop: 16 }}>
          Asunción · Paraguay · Gran Área Metropolitana
        </p>
      </div>
    </div>
  );
}
