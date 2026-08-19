import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { experiencesData } from "./experiencesData";
import "./ExperienceDetails.css";

export default function ExperienceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Dynamic admin data loop sync checks
  const savedAdminExps = localStorage.getItem(
    "mahtostays_global_experiences_v2",
  );
  const totalAvailableExperiencesList = savedAdminExps
    ? JSON.parse(savedAdminExps)
    : [...experiencesData];
  const exp = totalAvailableExperiencesList.find((item) => item.id === id);

  const [selectedImg, setSelectedImg] = useState(null);

  if (!exp) {
    return (
      <div
        style={{
          padding: "100px",
          textAlign: "center",
          fontFamily: "sans-serif",
        }}
      >
        <h2>Experience not found!</h2>
        <button
          onClick={() => navigate("/")}
          style={{ cursor: "pointer", padding: "10px 20px" }}
        >
          Go Back Home
        </button>
      </div>
    );
  }

  // Explicit array slots linking for 4 exact index blocks
  const expImages =
    Array.isArray(exp.images) && exp.images.length > 0
      ? exp.images
      : [
          exp.image || exp.img || "https://unsplash.com",
          exp.img2 || exp.image || "https://unsplash.com",
          exp.img3 || exp.image || "https://unsplash.com",
          exp.img4 || exp.image || "https://unsplash.com",
        ];

  return (
    <div className="exp-details-page-root">
      <div>
        <button className="exp-back-btn" onClick={() => navigate("/")}>
          ← Back to Explore
        </button>
      </div>

      <h1 style={{ fontSize: "28px", margin: "0 0 10px 0", fontWeight: "700" }}>
        {exp.title}
      </h1>
      <p style={{ color: "#717171", margin: "0 0 24px 0", fontSize: "15px" }}>
        👤 Hosted by {exp.hosts || exp.hostName || "Aryan & Team"} · ★ 5.0 · Top
        Experience
      </p>

      {/* --- FIXED: 4 IMAGES IN A SINGLE FLAT LINE WITH UNIQUE INDEXES 🎯 --- */}
      <div className="exp-images-collage-grid">
        <div
          className="collage-frame-node"
          onClick={() => setSelectedImg(expImages[0])}
        >
          <img src={expImages[0]} alt="View 1" />
        </div>
        <div
          className="collage-frame-node"
          onClick={() => setSelectedImg(expImages[1] || expImages[0])}
        >
          <img src={expImages[1] || expImages[0]} alt="View 2" />
        </div>
        <div
          className="collage-frame-node"
          onClick={() => setSelectedImg(expImages[2] || expImages[0])}
        >
          <img src={expImages[2] || expImages[0]} alt="View 3" />
        </div>
        <div
          className="collage-frame-node"
          onClick={() => setSelectedImg(expImages[3] || expImages[0])}
        >
          <img src={expImages[3] || expImages[0]} alt="View 4" />
        </div>
      </div>

      {/* Info Parallel Split Layout Viewports */}
      <div className="exp-info-split-row">
        <div className="exp-left-content">
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "700",
              margin: "0 0 16px 0",
            }}
          >
            What you'll do inside this adventure ride
          </h3>
          <ul
            style={{
              paddingLeft: "20px",
              color: "#484848",
              lineHeight: "1.6",
              fontSize: "15px",
              listStyleType: "none",
            }}
          >
            {exp.whatYouDo && exp.whatYouDo.length > 0 ? (
              exp.whatYouDo.map((item, i) => (
                <li key={i} style={{ marginBottom: "12px" }}>
                  <strong style={{ color: "#222" }}>
                    ✨ {item.title || item}:
                  </strong>{" "}
                  <span style={{ color: "#484848" }}>{item.text || ""}</span>
                </li>
              ))
            ) : (
              <li>
                ✨ Immersive local tour insights with seasoned expert handlers.
              </li>
            )}
          </ul>
        </div>

        <div className="exp-right-sidebar">
          <div className="booking-sidebar-card">
            <h3
              style={{ fontSize: "24px", margin: "0 0 8px 0", color: "#222" }}
            >
              {exp.price}
            </h3>
            <p
              style={{
                color: "#717171",
                margin: "0 0 20px 0",
                fontSize: "14px",
              }}
            >
              per seat / attendee
            </p>
            <hr
              style={{
                border: "0",
                borderTop: "1px solid #ebebeb",
                margin: "16px 0",
              }}
            />
            <button
              className="book-btn-main"
              onClick={() => alert(`🎉 Booking generated for ${exp.title}!`)}
            >
              Book Tickets Online
            </button>
          </div>
        </div>
      </div>

      {/* Global Image Popup Viewport Modal */}
      {selectedImg && (
        <div
          className="exp-zoom-popup-modal-overlay"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.85)",
            zIndex: 4000,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
          onClick={() => setSelectedImg(null)}
        >
          <div
            style={{ position: "relative", maxWidth: "80%", maxHeight: "80%" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImg(null)}
              style={{
                position: "absolute",
                top: "-40px",
                right: 0,
                background: "white",
                border: "none",
                padding: "6px 12px",
                borderRadius: "4px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              ✕ Close
            </button>
            <img
              src={selectedImg}
              alt="Enlarged Previews"
              style={{
                width: "100%",
                height: "auto",
                maxHeight: "75vh",
                borderRadius: "12px",
                objectFit: "contain",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
