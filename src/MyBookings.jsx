import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

import "./MyBookings.css";
export default function MyBookings({
  user,
  onLogout,
  onLoginSuccess,
  favouritesCount,
}) {
  const navigate = useNavigate();
  const [successMessage, setSuccessMessage] = useState("");

  // --- PERFECT CLEAN INITIALIZATION (No useEffect Required!) ---
  // Page load hote hi state khud local database check karke filtered array parse kar degi
  const [userBookings, setUsersBookings] = useState(() => {
    if (user) {
      const allBookingsRaw = localStorage.getItem("mahtostays_global_bookings");
      const allBookingsArray = allBookingsRaw ? JSON.parse(allBookingsRaw) : [];
      return allBookingsArray.filter((bk) => bk.customerEmail === user.email);
    }
    return [];
  });

  // --- CANCELLATION HANDLER FUNCTION WITH PASSWORD GUARD ---
  const handleCancelClick = (bookingId, userPhone) => {
    const enteredPassword = prompt(
      "🔒 Enter your password to confirm booking cancellation:",
    );

    if (enteredPassword === null) return;

    const savedUserRaw = localStorage.getItem(user.email);
    const userData = JSON.parse(savedUserRaw);

    if (enteredPassword !== userData.password) {
      alert("❌ Incorrect Password! Booking cancellation denied.");
      return;
    }

    // --- REMOVE FLOW EXECUTION (DELETE LOGIC) ---
    const allBookingsRaw = localStorage.getItem("mahtostays_global_bookings");
    const allBookingsArray = allBookingsRaw ? JSON.parse(allBookingsRaw) : [];

    const updatedGlobalBookings = allBookingsArray.filter(
      (bk) => bk.bookingId !== bookingId,
    );
    localStorage.setItem(
      "mahtostays_global_bookings",
      JSON.stringify(updatedGlobalBookings),
    );

    // Realtime local UI screen update update
    setUsersBookings(userBookings.filter((bk) => bk.bookingId !== bookingId));
    setSuccessMessage(
      `✅ Cancellation link sent to ${userPhone}, please proceed further on that.`,
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bookings-page-root-wrapper">
      <Header
        activeTab="bookings"
        user={user}
        onLogout={onLogout}
        onLoginSuccess={onLoginSuccess}
        favouritesCount={favouritesCount}
      />

      <div className="bookings-main-container">
        <div className="bookings-page-header">
          <h1 className="bookings-title">My Booked Holiday Stays ✈️</h1>
          <p className="bookings-subtitle">
            Hello {user.name}, you have {userBookings.length} confirmed active
            reservations inside the system.
          </p>
        </div>

        {successMessage && (
          <div className="bookings-success-banner-alert">
            <span>{successMessage}</span>
            <button
              className="banner-ok-action-btn"
              onClick={() => setSuccessMessage("")}
            >
              OK, Understood
            </button>
          </div>
        )}

        {userBookings.length > 0 ? (
          <div className="bookings-list-grid-layout">
            {userBookings.map((bk) => (
              <div key={bk.bookingId} className="booking-item-card-box">
                <div className="booking-card-top-header">
                  <span className="booking-badge-tag">Confirmed Stays</span>
                  <span className="booking-id-stub">
                    ID: {bk.bookingId.split("-")[1] || "Active"}
                  </span>
                </div>

                <div className="booking-card-body-details">
                  <h3>{bk.propertyTitle}</h3>
                  <p className="bk-meta-location">📍 {bk.propertyLocation}</p>
                  <hr className="bk-card-divider" />

                  <div className="bk-data-row-metrics">
                    <strong>STAYS DURATION:</strong>
                    <span>
                      {bk.checkInDate} ➔ {bk.checkOutDate}
                    </span>
                  </div>
                  <div className="bk-data-row-metrics">
                    <strong>TOTAL GUESTS:</strong>
                    <span>
                      {bk.totalGuests}{" "}
                      {bk.totalGuests === 1
                        ? "Guest attending"
                        : "Guests attending"}
                    </span>
                  </div>
                  <div className="bk-data-row-metrics">
                    <strong>PHONE CONTACT:</strong>
                    <span>{bk.customerPhone}</span>
                  </div>
                  <div className="bk-data-row-metrics total-paid-highlight">
                    <strong>TOTAL AMOUNT DUE:</strong>
                    <span className="paid-accent-price">
                      {bk.totalPaidAmount}
                    </span>
                  </div>
                </div>

                <button
                  className="booking-cancel-trigger-action-btn"
                  onClick={() =>
                    handleCancelClick(bk.bookingId, bk.customerPhone)
                  }
                >
                  Cancel This Reservation
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="bookings-empty-state-card">
            <span className="empty-calendar-icon">📅</span>
            <h3>No trips or stays booked yet</h3>
            <p>
              Looks like you haven't reserved any dream holiday destinations.
              Head back to home feed to explore luxury properties!
            </p>
            <button className="bk-explore-btn" onClick={() => navigate("/")}>
              Find Stays Now
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
