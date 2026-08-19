import { useNavigate } from "react-router-dom";
import { propertiesData } from "./propertiesData";
import Header from "./Header";
import Footer from "./Footer";
import "./Favourites.css";

export default function Favourites({
  user,
  onLogout,
  onLoginSuccess,
  favourites = [],
  onToggleLike,
}) {
  const navigate = useNavigate();
  const likedProperties = propertiesData.filter((item) =>
    favourites.includes(item.id),
  );

  return (
    <div className="fav-page-root-wrapper">
      <Header
        activeTab="favourites"
        user={user}
        onLogout={onLogout}
        onLoginSuccess={onLoginSuccess}
        favouritesCount={favourites.length}
      />
      <div className="favourites-page-container">
        <div className="fav-page-header">
          <h1 className="fav-title">
            All your favourite properties are right here ✨
          </h1>
          <p className="fav-subtitle">
            Hello {user.name}, you have shortlisted {likedProperties.length}{" "}
            dream stays on MahtoStays.
          </p>
        </div>

        {likedProperties.length > 0 ? (
          <div className="favourites-grid-layout">
            {likedProperties.map((item) => (
              <div
                key={item.id}
                className="fav-property-card"
                onClick={() => navigate(`/property/${item.id}`)}
              >
                <div className="fav-img-wrapper">
                  <img src={item.image} alt={item.title} />
                  <button
                    className="fav-remove-heart-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleLike(item.id);
                    }}
                  >
                    ❤️
                  </button>
                </div>
                <div className="fav-info-box">
                  <div className="fav-info-header-row">
                    <h4>{item.title}</h4>
                    <span>★ {item.rating}</span>
                  </div>
                  <p className="fav-location-sub">{item.location}</p>
                  <p className="fav-meta-price">
                    <strong>{item.price}</strong> / night
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="fav-empty-state-card">
            <span className="empty-heart-icon">💔</span>
            <h3>No favorites saved yet</h3>
            <p>
              When searching for stays, tap the heart icon to save your favorite
              listings here.
            </p>
            <button className="fav-explore-btn" onClick={() => navigate("/")}>
              Explore Homes Now
            </button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
