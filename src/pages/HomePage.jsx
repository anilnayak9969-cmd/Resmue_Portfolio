import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <>
      {/* 👇 Inject keyframes here */}
      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>

      <div
        style={{
          minHeight: "100vh",
          background: "#0f172a",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px"
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            maxWidth: "1100px",
            width: "100%",
            gap: "40px"
          }}
        >
          {/* LEFT CONTENT */}
          <div style={{ flex: "1", minWidth: "300px" }}>
            <h1 style={{ fontSize: "42px", marginBottom: "10px" }}>
              Hi, I'm{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #6366f1, #22c55e)",
                  WebkitBackgroundClip: "text",
                  color: "transparent"
                }}
              >
                Anil Nayak
              </span>
            </h1>

            <h4 style={{ color: "#94a3b8", marginBottom: "15px" }}>
              Frontend Developer
            </h4>

            <p style={{ maxWidth: "400px", marginBottom: "20px" }}>
              I build modern, responsive, and high-performance web
              applications using React and JavaScript.
            </p>

            {/* BUTTONS */}
            <div style={{ display: "flex", gap: "15px" }}>
              <button
                onClick={() => navigate("/projects")}
                style={primaryBtn}
              >
                View Projects 🚀
              </button>

              <button
                onClick={() => navigate("/contact")}
                style={secondaryBtn}
              >
                Contact Me
              </button>
            </div>

            {/* TECH STACK */}
            <div style={{ marginTop: "25px" }}>
              <p style={{ marginBottom: "8px", color: "#94a3b8" }}>
                Tech Stack:
              </p>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {["React", "JavaScript", "HTML", "CSS"].map((tech, i) => (
                  <span key={i} style={badgeStyle}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div style={{ flex: "1", textAlign: "center" }}>
            <img
              src="https://logo.svgcdn.com/logos/react.png"
              alt="react"
              style={{
                width: "180px",
                filter: "drop-shadow(0 0 20px rgba(99,102,241,0.5))",
                animation: "spin 6s linear infinite" // 👈 inline animation
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}

/* BUTTON STYLES */
const primaryBtn = {
  padding: "10px 20px",
  border: "none",
  borderRadius: "8px",
  background: "#6366f1",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold"
};

const secondaryBtn = {
  padding: "10px 20px",
  border: "1px solid #6366f1",
  borderRadius: "8px",
  background: "transparent",
  color: "#6366f1",
  cursor: "pointer",
  fontWeight: "bold"
};

/* BADGE STYLE */
const badgeStyle = {
  padding: "5px 10px",
  background: "#1e293b",
  borderRadius: "20px",
  fontSize: "12px"
};

export default HomePage;