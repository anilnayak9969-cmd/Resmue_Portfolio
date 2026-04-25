import { useState } from "react";

function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!form.message.trim()) {
      newErrors.message = "Message cannot be empty";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccess("");
    } else {
      setErrors({});
      setSuccess("Message sent successfully! 🚀");

      setForm({
        name: "",
        email: "",
        message: ""
      });
    }
  };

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
        Get In Touch
      </h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "30px",
          justifyContent: "center"
        }}
      >
        {/* LEFT SIDE (DETAILS) */}
        <div
          style={{
            flex: "1",
            minWidth: "280px",
            background: "#1e293b",
            padding: "30px",
            borderRadius: "12px"
          }}
        >
          <h4 style={{ color: "#6366f1", marginBottom: "15px" }}>
            Contact Info
          </h4>

          <p>📍 Mumbai, India</p>
          <p>📧 anilnayak9969@gmail.com</p>
          <p>📞 +91 9969079783</p>

          {/* 🔥 FOLLOW SECTION UPDATED */}
          <div style={{ marginTop: "20px" }}>
            <p>Follow Me</p>

            <div style={{ display: "flex", gap: "15px" }}>
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/anil-nayak-8566a122b/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
                  alt="LinkedIn"
                  style={socialIcon}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.transform = "scale(1.2)")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                />
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/anilnayak9969-cmd"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733553.png"
                  alt="GitHub"
                  style={socialIcon}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.transform = "scale(1.2)")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE (FORM) */}
        <form
          onSubmit={handleSubmit}
          style={{
            flex: "1",
            minWidth: "280px",
            background: "#1e293b",
            padding: "30px",
            borderRadius: "12px"
          }}
        >
          <h4 style={{ color: "#6366f1", marginBottom: "15px" }}>
            Send Message
          </h4>

          <input
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            style={inputStyle}
          />
          {errors.name && <p style={errorStyle}>{errors.name}</p>}

          <input
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            style={inputStyle}
          />
          {errors.email && <p style={errorStyle}>{errors.email}</p>}

          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            style={inputStyle}
          />
          {errors.message && <p style={errorStyle}>{errors.message}</p>}

          <button type="submit" style={buttonStyle}>
            Send Message 🚀
          </button>

          {success && (
            <p style={{ color: "#22c55e", marginTop: "10px" }}>
              {success}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

/* STYLES */
const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "6px",
  border: "none",
  background: "#334155",
  color: "white"
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  border: "none",
  borderRadius: "6px",
  background: "#6366f1",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
  marginTop: "10px"
};

const errorStyle = {
  color: "#ef4444",
  fontSize: "14px",
  marginBottom: "10px"
};

/* 🔥 SOCIAL ICON STYLE */
const socialIcon = {
  width: "35px",
  height: "35px",
  cursor: "pointer",
  transition: "0.3s"
};

export default ContactPage;