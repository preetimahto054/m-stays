import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import AuthModal from "./AuthModal";
import "./Header.css";

function Header({
  activeTab,
  onHomeClick,
  onExperiencesClick,
  user,
  onLogout,
  onLoginSuccess,
  favouritesCount = 0,
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const menuRef = useRef(null);
  const navigate = useNavigate();

  let bookingsCount = 0;
  if (user) {
    const allBookingsRaw = localStorage.getItem("mahtostays_global_bookings");
    const allBookingsArray = allBookingsRaw ? JSON.parse(allBookingsRaw) : [];
    const userBookings = allBookingsArray.filter(
      (bk) => bk.customerEmail === user.email,
    );
    bookingsCount = userBookings.length;
  }

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const openAuth = (mode) => {
    setAuthMode(mode);
    setIsAuthOpen(true);
    setIsMenuOpen(false);
  };

  // Check condition parameters to find if the user session is administrator
  const isAdminSession = user && user.email === "admin@mahtostays.com";

  return (
    <header className="header">
      <div
        className="header-left"
        onClick={() => {
          navigate("/");
          if (onHomeClick) onHomeClick();
        }}
      >
        <div className="logo-icon">🗓️</div>
        <span className="brand-name">M-Stays</span>
      </div>

      <div className="header-center">
        <span
          className={`nav-item ${activeTab === "homes" ? "active-nav" : ""}`}
          onClick={() => {
            navigate("/");
            if (onHomeClick) onHomeClick();
          }}
        >
          Homes
        </span>
        <span
          className={`nav-item ${activeTab === "experiences" ? "active-nav" : ""}`}
          onClick={() => {
            navigate("/");
            if (onExperiencesClick) onExperiencesClick();
          }}
        >
          Experiences
        </span>

        {user && favouritesCount > 0 && (
          <span
            className={`nav-item ${activeTab === "favourites" ? "active-nav" : ""}`}
            onClick={() => navigate("/favourites")}
          >
            Favourites
            <span
              style={{
                backgroundColor: "#969424",
                color: "white",
                borderRadius: "50%",
                padding: "2px 6px",
                fontSize: "10px",
                marginLeft: "4px",
                fontWeight: "bold",
              }}
            >
              {favouritesCount}
            </span>
          </span>
        )}

        {/* 1. SEEDHA MAGIC TAB REVEAL LOGIC: Admin credentials hotey hi homes ke right side tab chamak jayega */}
        {isAdminSession && (
          <span
            className={`nav-item ${activeTab === "admin" ? "active-nav" : ""}`}
            onClick={() => navigate("/admin-command")}
            style={{ color: "#969424", fontWeight: "bold" }}
          >
            🌟 Admin Central
          </span>
        )}
      </div>

      <div
        className="header-right-wrapper"
        style={{ display: "flex", alignItems: "center", gap: "12px" }}
      >
        {user && (
          <span
            style={{
              fontSize: "14px",
              fontWeight: "600",
              color: "#222222",
              fontFamily: "sans-serif",
            }}
          >
            Hello, {user.name} 👋
          </span>
        )}

        <div className="header-right" ref={menuRef}>
          <button
            className="menu-button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="hamburger-lines">
              <span className="line"></span>
              <span className="line"></span>
              <span className="line"></span>
            </div>
          </button>

          {isMenuOpen && (
            <div className="dropdown-menu">
              {!user ? (
                <>
                  <div
                    className="dropdown-item bold-item"
                    onClick={() => openAuth("signup")}
                  >
                    Sign up
                  </div>
                  <div
                    className="dropdown-item"
                    onClick={() => openAuth("login")}
                  >
                    Log in
                  </div>
                </>
              ) : (
                <>
                  {isAdminSession && (
                    <div
                      className="dropdown-item"
                      onClick={() => {
                        navigate("/admin-command");
                        setIsMenuOpen(false);
                      }}
                      style={{ fontWeight: "bold", color: "#969424" }}
                    >
                      Central Control Room 👑
                    </div>
                  )}
                  <div
                    className="dropdown-item"
                    onClick={() => {
                      navigate("/favourites");
                      setIsMenuOpen(false);
                    }}
                  >
                    My Favourites ({favouritesCount})
                  </div>

                  <div
                    className="dropdown-item"
                    onClick={() => {
                      navigate("/bookings");
                      setIsMenuOpen(false);
                    }}
                    style={{ fontWeight: "600" }}
                  >
                    My Bookings ({bookingsCount})
                  </div>

                  <hr className="divider" />
                  <div
                    className="dropdown-item logout-action-btn"
                    style={{ color: "#c13515", fontWeight: "600" }}
                    onClick={() => {
                      onLogout();
                      navigate("/");
                      setIsMenuOpen(false);
                    }}
                  >
                    Log out
                  </div>
                </>
              )}
              <hr className="divider" />
              <div className="dropdown-item">Help Centre</div>
            </div>
          )}
        </div>
      </div>

      <AuthModal
        key={authMode}
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialMode={authMode}
        onLoginSuccess={onLoginSuccess}
      />
    </header>
  );
}

export default Header;
