import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./SearchBar.css";

export default function SearchBar() {
  const navigate = useNavigate();
  const searchRef = useRef(null);

  // States for Input handling
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  // States to open custom prediction overlays
  const [activeDropdown, setActiveDropdown] = useState(null); // 'where', 'when', 'who'

  // Available locations in our system
  const availableLocations = [
    { name: "North Goa", target: "goa" },
    { name: "Lonavala", target: "lonavala" },
    { name: "Manali", target: "manali" },
    { name: "Ooty", target: "ooty" },
    { name: "Jaipur", target: "jaipur" },
  ];

  // Filter dynamic prediction suggestions based on what user types
  const filteredSuggestions = availableLocations.filter((loc) =>
    loc.name.toLowerCase().includes(destination.toLowerCase()),
  );

  // Screen pe aur kahi click karne se panels close ho jayenge
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle Form Submit / Search Button Click
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!destination.trim()) return;

    // Smooth check formatting matching targets
    let queryTarget = destination.trim().toLowerCase();
    if (queryTarget.includes("goa")) queryTarget = "goa";
    else if (queryTarget.includes("lonavala")) queryTarget = "lonavala";
    else if (queryTarget.includes("manali")) queryTarget = "manali";
    else if (queryTarget.includes("ooty")) queryTarget = "ooty";
    else if (queryTarget.includes("jaipur")) queryTarget = "jaipur";

    // Direct user to search-details with string parameters
    navigate(`/search-details?query=${queryTarget}`);
    setActiveDropdown(null);
  };

  // Suggestion card click handle
  const handleSuggestionClick = (locName, target) => {
    setDestination(locName);
    setActiveDropdown(null);

    // Smooth scroll directly to the section card row
    const sectionElement = document.querySelector(`[category="${target}"]`);
    if (sectionElement) {
      sectionElement.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="search-bar-container" ref={searchRef}>
      <form className="search-bar-form" onSubmit={handleSearchSubmit}>
        {/* 1. WHERE FIELD */}
        <div
          className={`search-field ${activeDropdown === "where" ? "field-active" : ""}`}
          onClick={() => setActiveDropdown("where")}
        >
          <label className="field-label">Where</label>
          <input
            type="text"
            placeholder="Search destinations"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="field-input"
          />

          {/* Autocomplete Dynamic Dropdown */}
          {activeDropdown === "where" && (
            <div className="search-dropdown-panel suggestions-box">
              <p className="dropdown-panel-title">Available Destinations</p>
              {filteredSuggestions.length > 0 ? (
                filteredSuggestions.map((loc, idx) => (
                  <div
                    key={idx}
                    className="suggestion-row-item"
                    onClick={() => handleSuggestionClick(loc.name, loc.target)}
                  >
                    <span className="pin-icon">📍</span>
                    <span>{loc.name}</span>
                  </div>
                ))
              ) : (
                <div className="suggestion-no-match">
                  No direct matches (Will open details page)
                </div>
              )}
            </div>
          )}
        </div>

        <div className="field-divider"></div>

        {/* 2. WHEN FIELD (With Real HTML Date Inputs) */}
        <div
          className={`search-field ${activeDropdown === "when" ? "field-active" : ""}`}
          onClick={() => setActiveDropdown("when")}
        >
          <label className="field-label">When</label>
          <div className="date-inputs-row">
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="custom-date-picker-input"
              onClick={(e) => e.stopPropagation()}
            />
            <span className="date-arrow">➔</span>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="custom-date-picker-input"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>

        <div className="field-divider"></div>

        {/* 3. WHO FIELD (With Add/Subtract Guest Count Controllers) */}
        <div
          className={`search-field guest-field ${activeDropdown === "who" ? "field-active" : ""}`}
          onClick={() => setActiveDropdown("who")}
        >
          <div className="guest-text-box">
            <label className="field-label">Who</label>
            <span className="field-placeholder">
              {guests} {guests === 1 ? "guest" : "guests"}
            </span>
          </div>

          {/* Guest Count Selector panel */}
          {activeDropdown === "who" && (
            <div
              className="search-dropdown-panel guest-counter-box"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="counter-row">
                <div>
                  <strong>Guests</strong>
                  <p className="counter-sub">Ages 13 or above</p>
                </div>
                <div className="counter-action-buttons">
                  <button
                    type="button"
                    disabled={guests <= 1}
                    onClick={() => setGuests(guests - 1)}
                  >
                    -
                  </button>
                  <span>{guests}</span>
                  <button
                    type="button"
                    disabled={guests >= 16}
                    onClick={() => setGuests(guests + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Submit Search button */}
          <button
            type="submit"
            className="search-submit-btn"
            onClick={(e) => e.stopPropagation()}
          >
            <svg
              viewBox="0 0 32 32"
              style={{
                display: "block",
                fill: "none",
                height: "16px",
                width: "16px",
                stroke: "currentColor",
                strokeWidth: "4",
                overflow: "visible",
              }}
            >
              <path d="M13 24a11 11 0 1 0 0-22 11 11 0 0 0 0 22zm8-3 9 9"></path>
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
