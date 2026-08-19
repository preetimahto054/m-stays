import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { propertiesData } from "./propertiesData"; // Humara main data source
import "./PropertyDetails.css";

export default function PropertyDetails() {
  const { id } = useParams(); // URL se id grab karega (jaise goa-1)
  const navigate = useNavigate();

  const savedAdminProps = localStorage.getItem(
    "mahtostays_global_properties_v2",
  );
  const totalAvailablePropertiesList = savedAdminProps
    ? JSON.parse(savedAdminProps)
    : [...propertiesData];

  // Data se sahi property dhoondna uski id match karke
  const property = totalAvailablePropertiesList.find((item) => item.id === id);

  // Core reservation fields variables states
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guestCount, setGuestCount] = useState(1);
  const [phoneNumber, setPhoneNumber] = useState(""); // 1. Phone number state add kiya
  const [bookingMessage, setBookingMessage] = useState("");
  const [selectedImg, setSelectedImg] = useState(null); // Click Zoom modal state

  if (!property) {
    return <div className="pd-not-found">Property Not Found!</div>;
  }

  // --- MATHEMATICAL MULTIPLIER MATHS ---
  const cleanPriceNumber = parseInt(property.price.replace(/[^0-9]/g, ""), 10);
  const calculatedTotalAmount = cleanPriceNumber * guestCount;

  // --- CONFIRMATION HANDLER PIPELINES ---
  const handleReserveSubmit = (e) => {
    e.preventDefault();

    if (!checkIn || !checkOut || !phoneNumber.trim()) {
      alert("⚠️ Please select dates and provide a valid phone number!");
      return;
    }

    // Checking active authentication session
    const activeSessionRaw = localStorage.getItem("active_user_session");
    if (!activeSessionRaw) {
      alert(
        "🔒 Security Gate: Please Log In or Sign Up first using top menu before reserving a stay!",
      );
      const menuBtn = document.querySelector(".menu-button");
      if (menuBtn) menuBtn.click();
      return;
    }

    const currentLoggedInUser = JSON.parse(activeSessionRaw);

    if (currentLoggedInUser.email === "admin@mahtostays.com") {
      alert(
        "🔒 Admin accounts are restricted from booking or liking properties! Please use a regular customer account.",
      );
      return;
    }

    const existingBookingsRaw = localStorage.getItem(
      "mahtostays_global_bookings",
    );
    const currentBookingsArray = existingBookingsRaw
      ? JSON.parse(existingBookingsRaw)
      : [];

    const sequenceToken = currentBookingsArray.length + 101;
    const finalBookingId = `BK-${sequenceToken}-${property.id}`;

    // --- STRUCTURING THE GENUINE DATA BLOCK ---
    const newBookingRecord = {
      bookingId: finalBookingId,
      propertyTitle: property.title,
      propertyLocation: property.location,
      checkInDate: checkIn,
      checkOutDate: checkOut,
      totalGuests: guestCount,
      totalPaidAmount: `₹${calculatedTotalAmount.toLocaleString("en-IN")}`,
      customerName: currentLoggedInUser.name,
      customerEmail: currentLoggedInUser.email,
      customerPhone: phoneNumber.trim(), // 2. Phone number ko booking database object me lock kiya
    };

    currentBookingsArray.push(newBookingRecord);
    localStorage.setItem(
      "mahtostays_global_bookings",
      JSON.stringify(currentBookingsArray),
    );

    // --- DYNAMIC LIVE RECEIPT PRINT BANNER (Your requested wording) ---
    setBookingMessage(
      `🎉 Property stay from ${checkIn} to ${checkOut} for ${guestCount} ${guestCount === 1 ? "guest" : "guests"} is reserved! Receipt sent on ${phoneNumber.trim()}, Please do the payment from there and confirm your Booking.`,
    );

    // Reset phone form fields but keep session live
    setPhoneNumber("");
  };

  return (
    <div className="pd-page-root">
      <div className="pd-nav-strip">
        <button className="pd-back-btn" onClick={() => navigate("/")}>
          ← Back to Homes
        </button>
      </div>

      <div className="pd-split-layout">
        {/* LEFT COMPONENT COLUMN VIEWPORT */}
        <div className="pd-left-column">
          <h1 className="pd-main-title">{property.title}</h1>
          <p className="pd-meta-row">
            📍 {property.location} · ★ {property.rating} · Guest Favourite
          </p>

          {/* TRIPLE IMAGES COLLAGE GRID VIEW */}
          <div className="pd-images-collage-grid">
            <div
              className="pd-large-main-frame"
              onClick={() => setSelectedImg(property.image)}
            >
              <img src={property.image} alt={property.title} />
            </div>

            <div className="pd-small-sub-frames-column">
              <div
                className="pd-small-img-holder"
                onClick={() => setSelectedImg(property.img2 || property.image)}
              >
                <img
                  src={property.img2 || property.image}
                  alt={`${property.title} interior 1`}
                />
              </div>
              <div
                className="pd-small-img-holder"
                onClick={() => setSelectedImg(property.img3 || property.image)}
              >
                <img
                  src={property.img3 || property.image}
                  alt={`${property.title} interior 2`}
                />
              </div>
            </div>
          </div>

          <h3 className="pd-section-subheading">
            What this holiday stay offers
          </h3>
          <ul className="pd-facilities-bullet-list">
            {property.facilities.map((fac, i) => (
              <li key={i} className="pd-facility-item">
                🌿 {fac}
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT COMPONENT COLUMN: CALCULATOR ENGINE */}
        <div className="pd-right-sidebar-sticky">
          <div className="pd-booking-card-box">
            <div className="pd-card-head-row">
              <h3>
                {property.price} <span className="pd-light-label">/ night</span>
              </h3>
              <span className="pd-rating-badge">★ {property.rating}</span>
            </div>

            <form onSubmit={handleReserveSubmit} className="pd-form-stack">
              <div className="pd-dates-grid-split">
                <div className="pd-input-block">
                  <label>CHECK-IN DATE</label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    required
                  />
                </div>
                <div className="pd-input-block">
                  <label>CHECK-OUT DATE</label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="pd-dates-grid-split">
                <div className="pd-input-block">
                  <label>TOTAL ATTENDING GUESTS</label>
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? "guest" : "guests"}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 3. NEW PHONE NUMBER INPUT FIELD ADDED */}
                <div className="pd-input-block">
                  <label>PHONE NUMBER</label>
                  <input
                    type="tel"
                    placeholder="Enter 10-digit number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    pattern="[0-9]{10}"
                    title="Please enter a valid 10-digit phone number"
                    required
                  />
                </div>
              </div>

              <hr className="pd-card-divider" />

              <div className="pd-total-price-calculation-row">
                <span>Total Stays Amount:</span>
                <span className="pd-calculated-amount">
                  ₹{calculatedTotalAmount.toLocaleString("en-IN")}
                </span>
              </div>

              {bookingMessage && (
                <div className="pd-success-alert-banner">{bookingMessage}</div>
              )}

              <button type="submit" className="pd-submit-reserve-btn">
                Reserve Property Stay
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Enlarged Image PopUp Modal overlay layer */}
      {selectedImg && (
        <div
          className="pd-image-popup-modal"
          onClick={() => setSelectedImg(null)}
        >
          <div
            className="pd-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="pd-close-modal-btn"
              onClick={() => setSelectedImg(null)}
            >
              ✕ Close Photo
            </button>
            <img src={selectedImg} alt="Enlarged view viewport" />
          </div>
        </div>
      )}
    </div>
  );
}
