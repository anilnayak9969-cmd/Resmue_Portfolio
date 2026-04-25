function ProjectsPage() {
  const projects = [
    {
      title: "Portfolio Github Website",
      desc: "A personal portfolio built using React showcasing my skills and projects.",
      link: "https://github.com/anilnayak9969-cmd"
    },
    {
      title: "Movie Search",
      desc: "A movie search application with dynamic UI and API integration.",
      link: "https://movie-search1-beta.vercel.app/"
    },
    {
      title: "Online Shopping Websites ",
      desc: "I have used HTML to structure web pages, CSS to style and design them, and Bootstrap were used , using pre-built components.",
      link: "https://responsive-web-page1-i9jb.vercel.app/"
    }
  ];

  return (
    <div
      style={{
        padding: "40px",
        background: "#0f172a",
        color: "white",
        minHeight: "100vh"
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>Projects</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px"
        }}
      >
        {projects.map((project, index) => (
          <div
            key={index}
            style={{
              background: "#1e293b",
              padding: "20px",
              borderRadius: "12px",
              transition: "0.3s",
              boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
            }}
          >
            <h5 style={{ marginBottom: "10px" }}>{project.title}</h5>

            <p style={{ color: "#94a3b8", fontSize: "14px" }}>
              {project.desc}
            </p>

            <button
              style={{
                marginTop: "15px",
                padding: "8px 15px",
                border: "none",
                borderRadius: "6px",
                background: "#6366f1",
                color: "white",
                cursor: "pointer"
              }}
              onClick={() => {
                if (project.link !== "#") {
                  window.open(project.link, "_blank");
                }
              }}
            >
              Live Demo 🚀
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProjectsPage;