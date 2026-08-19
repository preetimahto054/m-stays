import { useNavigate, useSearchParams } from "react-router-dom";
import { propertiesData } from "./propertiesData";
import "./SearchDetails.css";

export default function SearchDetails() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // URL parameters se raw destination query extract karo
  const searchQuery = searchParams.get("query") || "";

  // Data array se matching results match karke nikalna
  const filteredResults = propertiesData.filter(
    (item) => item.category === searchQuery.toLowerCase(),
  );

  // Capitalize title tracking for UI header header string
  const cleanTitle = searchQuery
    ? searchQuery.charAt(0).toUpperCase() + searchQuery.slice(1)
    : "";

  return (
    <div className="search-results-page-container">
      {/* Top Header Controls Sticky Bar */}
      <div className="results-top-nav">
        <div className="nav-brand-title" onClick={() => navigate("/")}>
          <span className="logo-spark">🗓️</span> M-Stays Results
        </div>
        <button className="nav-home-back-btn" onClick={() => navigate("/")}>
          ← Back to Main Page
        </button>
      </div>

      {/* Dynamic Conditional Rendering */}
      {filteredResults.length > 0 ? (
        <div className="results-success-view">
          <h2 className="results-heading-view">
            Stays available in{" "}
            <span className="highlight-text-theme">{cleanTitle}</span>
          </h2>
          <p className="results-subtext">
            Showing {filteredResults.length} beautiful properties matching your
            search query.
          </p>

          {/* 4 Column Standard Classic Grid Layout Grid */}
          <div className="search-properties-grid-layout">
            {filteredResults.map((item) => (
              <div
                key={item.id}
                className="result-property-card"
                onClick={() => navigate(`/property/${item.id}`)}
              >
                <div className="result-img-wrapper">
                  <img src={item.image} alt={item.title} />
                  {item.isGuestFavourite && (
                    <span className="result-guest-tag">Guest favourite</span>
                  )}
                </div>
                <div className="result-info-box">
                  <div className="result-info-header-row">
                    <h4>{item.title}</h4>
                    <span>★ {item.rating}</span>
                  </div>
                  <p className="result-meta-price">
                    <strong>{item.price}</strong> / night
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Fallback: Cute Under Construction layout when location doesn't exist */
        <div className="construction-container">
          <div className="construction-content">
            <div className="construction-icon">🛠️</div>
            <h1 className="construction-title">😞 Details Not Found 😞</h1>
            <p className="construction-text">
              We couldn't find matching live listings for "
              <strong>{searchQuery}</strong>". We are currently working hard to
              expand properties here. Details are currently not available!
            </p>
            <button className="back-home-btn" onClick={() => navigate("/")}>
              Go Back Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
