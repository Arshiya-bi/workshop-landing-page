import { useState } from "react";

const workshops = {
  title: "AI & Robotics Summer Workshop",
  tagline: "Where Young Minds Meet the Future",
  ageGroup: "8–14 Years",
  duration: "4 Weeks",
  mode: "Online",
  fee: "₹2,999",
  startDate: "15 July 2026",
};

const outcomes = [
  "Build and program your own robot from scratch",
  "Learn Python basics through fun AI projects",
  "Create a working machine learning mini-model",
  "Understand how AI is used in real-world applications",
  "Present your final project to peers and mentors",
];

const faqs = [
  {
    q: "Do I need any prior coding experience?",
    a: "No prior experience needed! This workshop is designed for complete beginners aged 8–14 and starts from the very basics.",
  },
  {
    q: "What equipment does my child need?",
    a: "Just a laptop or desktop computer with a stable internet connection. All software tools used are free and web-based.",
  },
  {
    q: "Will there be a certificate at the end?",
    a: "Yes! Every participant who completes the workshop will receive a verified completion certificate from Kidrove.",
  },
];

export default function WorkshopLandingPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.phone) {
      alert("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#f0f4ff", minHeight: "100vh", color: "#1a1a2e" }}>

      {/* HERO */}
      <div style={{
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        color: "white", padding: "60px 20px", textAlign: "center"
      }}>
        <div style={{
          display: "inline-block", background: "#e94560", color: "white",
          padding: "6px 18px", borderRadius: "20px", fontSize: "13px",
          fontWeight: "600", marginBottom: "20px", letterSpacing: "1px"
        }}>
          🤖 SUMMER 2026
        </div>
        <h1 style={{ fontSize: "clamp(28px, 5vw, 52px)", fontWeight: "800", margin: "0 0 16px", lineHeight: 1.2 }}>
          {workshops.title}
        </h1>
        <p style={{ fontSize: "clamp(16px, 2vw, 20px)", opacity: 0.85, marginBottom: "32px" }}>
          {workshops.tagline}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", marginBottom: "40px" }}>
          {[
            { icon: "👦", label: "Age", value: workshops.ageGroup },
            { icon: "📅", label: "Duration", value: workshops.duration },
            { icon: "💻", label: "Mode", value: workshops.mode },
            { icon: "🗓️", label: "Starts", value: workshops.startDate },
          ].map((item) => (
            <div key={item.label} style={{
              background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.2)", borderRadius: "12px",
              padding: "12px 20px", textAlign: "center", minWidth: "120px"
            }}>
              <div style={{ fontSize: "22px" }}>{item.icon}</div>
              <div style={{ fontSize: "11px", opacity: 0.7, marginTop: "4px" }}>{item.label}</div>
              <div style={{ fontWeight: "700", fontSize: "15px" }}>{item.value}</div>
            </div>
          ))}
        </div>
        <button
          onClick={() => document.getElementById("register").scrollIntoView({ behavior: "smooth" })}
          style={{
            background: "#e94560", color: "white", border: "none",
            padding: "16px 40px", borderRadius: "30px", fontSize: "18px",
            fontWeight: "700", cursor: "pointer", boxShadow: "0 8px 24px rgba(233,69,96,0.4)",
            transition: "transform 0.2s"
          }}
          onMouseOver={e => e.target.style.transform = "scale(1.05)"}
          onMouseOut={e => e.target.style.transform = "scale(1)"}
        >
          Enroll Now — {workshops.fee} only
        </button>
      </div>

      {/* WORKSHOP DETAILS */}
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "60px 20px 0" }}>
        <h2 style={{ textAlign: "center", fontSize: "32px", fontWeight: "800", marginBottom: "40px", color: "#0f3460" }}>
          Workshop Details
        </h2>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px", marginBottom: "60px"
        }}>
          {[
            { icon: "👦", label: "Age Group", value: workshops.ageGroup },
            { icon: "⏱️", label: "Duration", value: workshops.duration },
            { icon: "🌐", label: "Mode", value: workshops.mode },
            { icon: "💰", label: "Fee", value: workshops.fee },
            { icon: "📅", label: "Start Date", value: workshops.startDate },
          ].map((item) => (
            <div key={item.label} style={{
              background: "white", borderRadius: "16px", padding: "24px",
              textAlign: "center", boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
              border: "2px solid #e8eeff"
            }}>
              <div style={{ fontSize: "32px", marginBottom: "8px" }}>{item.icon}</div>
              <div style={{ fontSize: "12px", color: "#888", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase" }}>{item.label}</div>
              <div style={{ fontSize: "18px", fontWeight: "700", color: "#0f3460", marginTop: "4px" }}>{item.value}</div>
            </div>
          ))}
        </div>

        {/* LEARNING OUTCOMES */}
        <h2 style={{ textAlign: "center", fontSize: "32px", fontWeight: "800", marginBottom: "12px", color: "#0f3460" }}>
          What Your Child Will Learn
        </h2>
        <p style={{ textAlign: "center", color: "#666", marginBottom: "32px" }}>
          5 hands-on skills that will give your child a head start in the world of technology
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "60px" }}>
          {outcomes.map((outcome, i) => (
            <div key={i} style={{
              background: "white", borderRadius: "12px", padding: "20px 24px",
              display: "flex", alignItems: "center", gap: "16px",
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: "2px solid #e8eeff"
            }}>
              <div style={{
                background: "#0f3460", color: "white", borderRadius: "50%",
                width: "36px", height: "36px", display: "flex", alignItems: "center",
                justifyContent: "center", fontWeight: "700", fontSize: "14px", flexShrink: 0
              }}>
                {i + 1}
              </div>
              <span style={{ fontSize: "16px", color: "#1a1a2e" }}>{outcome}</span>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <h2 style={{ textAlign: "center", fontSize: "32px", fontWeight: "800", marginBottom: "32px", color: "#0f3460" }}>
          Frequently Asked Questions
        </h2>
        <div style={{ marginBottom: "60px" }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{
              background: "white", borderRadius: "12px", marginBottom: "12px",
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)", overflow: "hidden",
              border: "2px solid " + (openFaq === i ? "#0f3460" : "#e8eeff")
            }}>
              <div
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{
                  padding: "20px 24px", cursor: "pointer", display: "flex",
                  justifyContent: "space-between", alignItems: "center", fontWeight: "600"
                }}
              >
                <span>{faq.q}</span>
                <span style={{ fontSize: "20px", color: "#0f3460" }}>{openFaq === i ? "−" : "+"}</span>
              </div>
              {openFaq === i && (
                <div style={{ padding: "0 24px 20px", color: "#555", lineHeight: 1.6 }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* REGISTRATION FORM */}
        <div id="register" style={{
          background: "linear-gradient(135deg, #0f3460, #16213e)",
          borderRadius: "24px", padding: "48px 32px", marginBottom: "60px",
          color: "white", textAlign: "center"
        }}>
          <h2 style={{ fontSize: "32px", fontWeight: "800", marginBottom: "8px" }}>
            Register Your Child Today!
          </h2>
          <p style={{ opacity: 0.8, marginBottom: "32px" }}>
            Limited seats available — secure your spot now
          </p>

          {submitted ? (
            <div style={{
              background: "rgba(255,255,255,0.1)", borderRadius: "16px",
              padding: "32px", fontSize: "20px"
            }}>
              🎉 Registration Successful! We'll contact you shortly.
            </div>
          ) : (
            <div style={{ maxWidth: "480px", margin: "0 auto" }}>
              {[
                { name: "name", placeholder: "Child's Full Name", type: "text" },
                { name: "email", placeholder: "Parent's Email Address", type: "email" },
                { name: "phone", placeholder: "Phone Number", type: "tel" },
              ].map((field) => (
                <input
                  key={field.name}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.name]}
                  onChange={handleChange}
                  style={{
                    width: "100%", padding: "14px 18px", borderRadius: "10px",
                    border: "2px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.1)",
                    color: "white", fontSize: "16px", marginBottom: "16px",
                    outline: "none", boxSizing: "border-box"
                  }}
                />
              ))}
              <button
                onClick={handleSubmit}
                disabled={loading}
                style={{
                  width: "100%", background: "#e94560", color: "white",
                  border: "none", padding: "16px", borderRadius: "10px",
                  fontSize: "18px", fontWeight: "700", cursor: "pointer",
                  opacity: loading ? 0.7 : 1
                }}
              >
                {loading ? "Submitting..." : `Enroll Now — ${workshops.fee}`}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* FOOTER */}
      <div style={{
        background: "#1a1a2e", color: "rgba(255,255,255,0.6)",
        textAlign: "center", padding: "24px", fontSize: "14px"
      }}>
        © 2026 Kidrove. All rights reserved. | Powered by GEMA Education Technology
      </div>
    </div>
  );
}