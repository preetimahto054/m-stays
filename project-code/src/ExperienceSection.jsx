import { useNavigate } from "react-router-dom";
import { experiencesData } from "./experiencesData";
import "./ExperienceSection.css";

export default function ExperienceSection({ customExperiences }) {
  const navigate = useNavigate();
  const displayExperiencesList =
    customExperiences && customExperiences.length > 0
      ? customExperiences
      : experiencesData;

  return (
    <div
      className="experience-section-wrapper"
      style={{
        maxWidth: "1280px",
        margin: "40px auto",
        padding: "0 40px",
        fontFamily: "sans-serif",
      }}
    >
      <h2
        style={{
          fontSize: "22px",
          fontWeight: "700",
          marginBottom: "20px",
          color: "#222",
        }}
      >
        MahtoStays Top Experiences 🎡
      </h2>

      <div
        className="experience-grid-layout"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "24px",
        }}
      >
        {displayExperiencesList.map((exp) => {
          let showcaseImage = "https://unsplash.com";
          if (exp.images && exp.images.length > 0) {
            showcaseImage = exp.images[0];
          } else if (typeof exp.image === "string" && exp.image) {
            showcaseImage = exp.image;
          } else if (typeof exp.img === "string" && exp.img) {
            showcaseImage = exp.img;
          }

          return (
            <div
              key={exp.id}
              className="experience-card-node"
              onClick={() => navigate(`/experience/${exp.id}`)}
              style={{
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Image Box Frame */}
              <div
                style={{
                  width: "100%",
                  height: "300px",
                  borderRadius: "12px",
                  overflow: "hidden",
                  marginBottom: "10px",
                }}
              >
                <img
                  src={showcaseImage}
                  alt={exp.title || "Experience Stay"}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.2s ease",
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.transform = "scale(1.02)")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                />
              </div>

              {/* Content Metadata Fields */}
              <h4
                style={{
                  margin: "0 0 4px 0",
                  fontSize: "15px",
                  fontWeight: "600",
                  color: "#222",
                }}
              >
                {exp.title || "Special Experience"}
              </h4>
              <p
                style={{
                  margin: "0 0 4px 0",
                  fontSize: "14px",
                  color: "#717171",
                }}
              >
                👤 Hosted by: {exp.hosts || exp.hostName || "Local Expert"}
              </p>
              <p
                style={{
                  margin: "0",
                  fontSize: "14px",
                  fontWeight: "700",
                  color: "#222",
                }}
              >
                {exp.price || "₹1,500"}{" "}
                <span style={{ fontWeight: "normal", color: "#717171" }}>
                  / person
                </span>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
