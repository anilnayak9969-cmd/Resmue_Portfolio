function ResumePage() {
  return (
    <div
      style={{
        padding: "40px",
        background: "#0f172a",
        color: "white",
        minHeight: "100vh"
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>Resume</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>

        {/* EDUCATION */}
        <div>
          <h4 style={{ color: "#6366f1", marginBottom: "15px" }}>
            🎓 Education
          </h4>

          <div
            style={{
              background: "#1e293b",
              padding: "20px",
              borderRadius: "10px"
            }}
          >
            <h5>Bachelor of Science (Animation and Multimedia).</h5>
            <p style={{ color: "#94a3b8" }}>The Global Open University, India</p>
            <span style={{ fontSize: "14px", color: "#94a3b8" }}>
             June 2021 – June 2024
            </span>
          </div>
        </div>

        {/* EXPERIENCE */}
        <div>
          <h4 style={{ color: "#6366f1", marginBottom: "15px" }}>
            💼 Fresher
          </h4>

          <div
            style={{
              background: "#1e293b",
              padding: "20px",
              borderRadius: "10px",
              marginBottom: "15px"
            }}
          >
            <h5>Pursuing in Full Stack Java Development–Master Program. </h5>
            <p style={{ color: "#94a3b8" }}>React</p>
            <span style={{ fontSize: "14px", color: "#94a3b8" }}>
              2026-2027
            </span>

            <ul style={{ marginTop: "10px", paddingLeft: "18px" }}>
              <li>Built responsive web applications using React</li>
              <li>Worked with REST APIs and dynamic UI</li>
              <li>Improved performance and UI/UX</li>
            </ul>
          </div>

          <div
            style={{
              background: "#1e293b",
              padding: "20px",
              borderRadius: "10px"
            }}
          >
            <h5>Frontend Developer</h5>
            <p style={{ color: "#94a3b8" }}></p>
            <span style={{ fontSize: "14px", color: "#94a3b8" }}>
              April 2026 - Present
            </span>

            <ul style={{ marginTop: "10px", paddingLeft: "18px" }}>
              <li>Developing scalable React applications</li>
              <li>Implementing reusable components</li>
              <li>Optimizing performance and SEO</li>
            </ul>
          </div>
        </div>

        {/* SKILLS */}
        <div>
          <h4 style={{ color: "#6366f1", marginBottom: "15px" }}>
            🛠 Skills
          </h4>

          {/* Skill Bar Function */}
          {[
            { name: "HTML", width: "90%" },
            { name: "CSS", width: "85%" },
            { name: "JavaScript", width: "80%" },
            { name: "React", width: "85%" }
          ].map((skill, i) => (
            <div key={i} style={{ marginBottom: "15px" }}>
              <p>{skill.name}</p>

              <div
                style={{
                  width: "100%",
                  height: "8px",
                  background: "#334155",
                  borderRadius: "5px"
                }}
              >
                <div
                  style={{
                    width: skill.width,
                    height: "100%",
                    background: "#6366f1",
                    borderRadius: "5px"
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default ResumePage;