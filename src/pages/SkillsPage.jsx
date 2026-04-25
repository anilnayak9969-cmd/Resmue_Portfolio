function SkillsPage() {
  const skills = [
    {
      name: "HTML",
      img: "https://cdn-icons-png.flaticon.com/512/732/732212.png"
    },
    {
      name: "CSS",
      img: "https://cdn-icons-png.flaticon.com/512/732/732190.png"
    },
    {
      name: "JavaScript",
      img: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png"
    },
    {
      name: "React",
      img: "https://cdn-icons-png.flaticon.com/512/919/919851.png"
    },
    {
      name: "Java",
      img: "https://cdn-icons-png.flaticon.com/512/226/226777.png"
    },
    {
      name: "Spring Boot",
      img: "https://www.svgrepo.com/show/333604/spring-boot.svg"
    },
    {
      name: "SQL",
      img: "https://cdn-icons-png.flaticon.com/512/4248/4248443.png"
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
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        Skills
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
          gap: "25px",
          maxWidth: "800px",
          margin: "auto"
        }}
      >
        {skills.map((skill, index) => (
          <div
            key={index}
            style={{
              background: "#1e293b",
              padding: "20px",
              borderRadius: "12px",
              textAlign: "center",
              transition: "0.3s"
            }}
          >
            <img
              src={skill.img}
              alt={skill.name}
              style={{
                width: "50px",
                marginBottom: "10px"
              }}
            />

            <p style={{ fontSize: "14px" }}>{skill.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SkillsPage;