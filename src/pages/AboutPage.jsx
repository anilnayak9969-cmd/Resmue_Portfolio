function AboutPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "50px"
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        About Me
      </h2>

      <div
        style={{
          maxWidth: "900px",
          margin: "auto",
          background: "#1e293b",
          padding: "30px",
          borderRadius: "12px",
          lineHeight: "1.7"
        }}
      >
        <p style={{ marginBottom: "20px", color: "#cbd5e1" }}>
          I am a <strong>creative and detail-oriented Junior Artist</strong> with a
          strong passion for visual storytelling and visual effects. I have
          foundational experience in composition and motion graphics, and
          working knowledge of tools such as <strong>Maya</strong>,{" "}
          <strong>Nuke</strong>, and <strong>After Effects</strong>.
        </p>

        <p style={{ marginBottom: "20px", color: "#cbd5e1" }}>
          Alongside my creative background, I am currently pursuing studies in
          the <strong>Information Technology</strong> field, developing skills in{" "}
          <strong>HTML</strong>, <strong>CSS</strong>,{" "}
          <strong>Bootstrap</strong>, and <strong>JavaScript</strong>.
        </p>

        <p style={{ marginBottom: "20px", color: "#cbd5e1" }}>
          This blend of creativity and technical knowledge helps me approach
          problems with both <strong>design thinking</strong> and{" "}
          <strong>logical solutions</strong>.
        </p>

        <p style={{ color: "#cbd5e1" }}>
          I am committed to continuous learning and eager to contribute to
          innovative projects in the <strong>VFX</strong> and{" "}
          <strong>technology industries</strong>.
        </p>

        {/* SKILLS TAGS */}
        <div style={{ marginTop: "25px" }}>
          <h5 style={{ marginBottom: "10px", color: "#6366f1" }}>
            Skills & Tools
          </h5>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "Bootstrap",
              "React",
              "Maya",
              "Nuke",
              "After Effects"
            ].map((skill, i) => (
              <span
                key={i}
                style={{
                  padding: "6px 12px",
                  background: "#334155",
                  borderRadius: "20px",
                  fontSize: "12px"
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;