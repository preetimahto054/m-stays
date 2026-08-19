import { useRef } from "react"; // useRef wapas add kiya arrows controller ke liye
import { useNavigate } from "react-router-dom";
import { propertiesData } from "./propertiesData";
import "./PropertySection.css";

function PropertySection({
  title,
  category,
  favourites = [],
  onToggleLike,
  customProperties,
}) {
  const navigate = useNavigate();

  // 1. PURANA SCROLL POINTER TARGET BACK (useRef)
  const scrollerRef = useRef(null);

  // --- DYNAMIC DATA FEED SYNC ---
  const mainDataFeed = customProperties || propertiesData;
  const filteredListings = mainDataFeed.filter(
    (item) => item.category === category,
  );

  // 2. PURANA SLIDER ARROWS MECHANICS BACK
  const handleScrollClick = (direction) => {
    if (scrollerRef.current) {
      const scrollAmount = 300; // Ek click par 300px slide hoga
      if (direction === "left") {
        scrollerRef.current.scrollLeft -= scrollAmount;
      } else {
        scrollerRef.current.scrollLeft += scrollAmount;
      }
    }
  };

  return (
    <div className="property-section-container">
      {/* Heading and Arrows Header Container Section */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
        }}
      >
        <h2 className="section-grid-title" style={{ margin: 0 }}>
          {title} ➔
        </h2>

        {/* 3. ARROWS INTERFACES LAYOUT CONNECTIONS */}
        <div
          className="slider-arrow-buttons-wrapper"
          style={{ display: "flex", gap: "8px" }}
        >
          <button
            onClick={() => handleScrollClick("left")}
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              border: "1px solid #dddddd",
              background: "white",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
            }}
          >
            ⟨
          </button>
          <button
            onClick={() => handleScrollClick("right")}
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              border: "1px solid #dddddd",
              background: "white",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
            }}
          >
            ⟩
          </button>
        </div>
      </div>

      {/* 4. ATTACHED REF BACK: Scroller div ke andar ref link inject kiya */}
      <div className="property-horizontal-grid-scroller" ref={scrollerRef}>
        {filteredListings.length > 0 ? (
          filteredListings.map((stay) => {
            const isLiked = favourites.includes(stay.id);

            return (
              <div
                key={stay.id}
                className="property-card-wrapper"
                onClick={() => navigate(`/property/${stay.id}`)}
              >
                <div className="card-image-canvas-box">
                  <img
                    src={stay.image}
                    alt={stay.title}
                    className="card-primary-pic"
                  />

                  <button
                    className={`card-heart-like-trigger ${isLiked ? "cherry-liked" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onToggleLike) onToggleLike(stay.id);
                    }}
                  >
                    <svg viewBox="0 0 32 32" className="heart-icon-svg">
                      <path d="M16 28.266l-1.866-1.706c-6.64-6.026-11-9.986-11-14.894 0-3.96 3.106-7.066 7.066-7.066 2.24 0 4.386 1.04 5.8 2.68 1.414-1.64 3.56-2.68 5.8-2.68 3.96 0 7.066 3.106 7.066 7.066 0 4.908-4.36 8.868-11 14.906l-1.866 1.694z"></path>
                    </svg>
                  </button>

                  {stay.isGuestFavourite && (
                    <span className="guest-fav-ribbon">Guest Favourite</span>
                  )}
                </div>

                <div className="card-content-metadata-block">
                  <div className="card-heading-title-row">
                    <h4>{stay.title}</h4>
                    <span className="card-star-metrics">★ {stay.rating}</span>
                  </div>
                  <p className="card-subtext-location">📍 {stay.location}</p>
                  <p className="card-pricing-duration-metric">
                    <strong>{stay.price}</strong>{" "}
                    <span className="light-duration">/ {stay.duration}</span>
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <p
            style={{ color: "#717171", fontSize: "14px", paddingLeft: "10px" }}
          >
            No active listings published for this destination.
          </p>
        )}
      </div>
    </div>
  );
}

export default PropertySection;
