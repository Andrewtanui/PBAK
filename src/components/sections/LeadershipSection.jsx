import React from "react";
import { Sprout } from "lucide-react";

export default function LeadershipSection() {
  const leadership = [
    {
      position: "Chairman",
      name: "Dr. Benjamin M. Kivuva",
      affiliation: "KALRO",
      image: "/leaders/kivuva.png"
    },
    {
      position: "Vice Chairman",
      name: "Dr. Juliana Cheboi",
      affiliation: "University of Nairobi",
      image: "/leaders/cheboi.png"
    },
    {
      position: "Secretary General",
      name: "Mr. Kennedy W. Mangwana",
      affiliation: "IRRI",
      image: "/leaders/mangwana.png"
    },
    {
      position: "Treasurer",
      name: "Dr. Gaudencia J. Kiptoo",
      affiliation: "Egerton University",
      image: "/leaders/kiptoo.png"
    },
    {
      position: "Editor",
      name: "Dr. Richard Chalo",
      affiliation: "KALRO",
      image: "/leaders/chalo.jpg"
    }
  ];

  return (
    <section id="leadership" style={{ padding: "8rem 0", background: "#fff" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 1.5rem" }}>
        
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span style={{
            color: "#059669",
            fontWeight: 700,
            fontSize: "0.875rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase"
          }}>
            Our Team
          </span>

          <h2 style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            margin: "1rem 0",
            color: "#1C1917"
          }}>
            Leadership
          </h2>

          <p style={{ fontSize: "1.1rem", color: "#57534E" }}>
            Office bearers elected every three years through AGM
          </p>
        </div>

        {/* Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "2.5rem"
        }}>
          
          {leadership.map((leader, index) => (
            <div
              key={index}
              style={{
                background: "#ffffff",
                borderRadius: 28,
                padding: "2.5rem 2rem",
                textAlign: "center",
                boxShadow: "0 12px 30px rgba(0,0,0,0.06)",
                transition: "transform .3s ease, box-shadow .3s ease"
              }}
              className="card-hover"
            >
              {/* Avatar */}
              <div style={{
                width: 120,
                height: 120,
                margin: "0 auto 1.5rem",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #059669, #10b981)",
                padding: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                {leader.image ? (
                  <img
                    src={leader.image}
                    alt={leader.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "50%",
                      background: "#fff"
                    }}
                  />
                ) : (
                  <span style={{
                    color: "#fff",
                    fontSize: "2rem",
                    fontWeight: 700
                  }}>
                    {leader.name.split(" ").map(n => n[0]).join("")}
                  </span>
                )}
              </div>

              {/* Info */}
              <h3 style={{
                fontSize: "1.3rem",
                fontWeight: 700,
                color: "#1C1917",
                marginBottom: "0.25rem"
              }}>
                {leader.name}
              </h3>

              <p style={{
                color: "#059669",
                fontWeight: 600,
                marginBottom: "0.75rem"
              }}>
                {leader.position}
              </p>

              <span style={{
                display: "inline-block",
                padding: "0.4rem 0.9rem",
                fontSize: "0.8rem",
                borderRadius: 999,
                background: "#ECFDF5",
                color: "#047857",
                fontWeight: 600
              }}>
                {leader.affiliation}
              </span>
            </div>
          ))}

          {/* Patron Card */}
          <div style={{
            background: "linear-gradient(135deg, #059669, #10b981)",
            borderRadius: 28,
            padding: "2.5rem",
            color: "#fff",
            textAlign: "center",
            boxShadow: "0 14px 36px rgba(5,150,105,0.35)"
          }}>
            <Sprout size={48} style={{ marginBottom: "1.5rem" }} />
            <h3 style={{ fontSize: "1.5rem", marginBottom: ".5rem" }}>
              Patron Organization
            </h3>
            <p style={{ fontSize: "2rem", fontWeight: 800 }}>KALRO</p>
            <p style={{ fontSize: ".9rem", opacity: .9 }}>
              Kenya Agricultural and Livestock Research Organization
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
