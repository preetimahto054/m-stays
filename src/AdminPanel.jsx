import { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import "./AdminPanel.css";

export default function AdminPanel({
  user,
  onLogout,
  onLoginSuccess,
  favouritesCount,
  propertiesList = [],
  experiencesList = [],
  onSaveProperty,
  onDeleteProperty,
  onSaveExperience,
  onDeleteExperience,
}) {
  // --- 1. LOCALSTORAGE SE REGISTERED USERS AUTO FETCH CONSOLE ---
  const [usersList] = useState(() => {
    const allUsers = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (
        key.includes("@") &&
        !key.startsWith("favs_") &&
        !key.startsWith("mahtostays_") &&
        !key.startsWith("bookings_") &&
        key !== "active_user_session"
      ) {
        try {
          const uData = JSON.parse(localStorage.getItem(key));
          if (uData && (uData.email || uData.password)) {
            allUsers.push(uData);
          }
        } catch {
          // parse silent filter bypass
        }
      }
    }
    return allUsers;
  });

  // --- 1B. ULTRA FULL INSPECTION DATA STACKS FOR GLOBAL BOOKINGS ---
  const [globalBookingsList] = useState(() => {
    const allBookingsCombined = [];

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);

      // Check 1: Customer profile user row items accounts verification check
      if (
        key.includes("@") &&
        !key.startsWith("favs_") &&
        !key.startsWith("mahtostays_") &&
        key !== "active_user_session"
      ) {
        try {
          const uData = JSON.parse(localStorage.getItem(key));
          const bookingTarget =
            uData?.bookings ||
            uData?.booking ||
            uData?.bookedProperties ||
            uData?.bookedExperiences;
          if (Array.isArray(bookingTarget) && bookingTarget.length > 0) {
            bookingTarget.forEach((b) => {
              allBookingsCombined.push({
                ...b,
                customerEmail: key,
              });
            });
          }
        } catch {
          /* bypass */
        }
      }

      // Check 2: Standalone arrays mapping logs checks
      if (
        key.startsWith("bookings_") ||
        key.startsWith("my_bookings_") ||
        key.startsWith("bookedProperties_") ||
        key === "all_bookings"
      ) {
        try {
          const rawArray = JSON.parse(localStorage.getItem(key));
          const standaloneArray = Array.isArray(rawArray)
            ? rawArray
            : rawArray?.bookings || [];
          if (Array.isArray(standaloneArray)) {
            standaloneArray.forEach((b) => {
              const alreadyLinked = allBookingsCombined.some(
                (exist) => exist.id === b.id && exist.title === b.title,
              );
              if (!alreadyLinked) {
                allBookingsCombined.push({
                  ...b,
                  customerEmail:
                    b.customerEmail ||
                    b.userEmail ||
                    key
                      .replace("bookings_", "")
                      .replace("my_bookings_", "")
                      .replace("bookedProperties_", ""),
                });
              }
            });
          }
        } catch {
          /* bypass */
        }
      }
    }
    return allBookingsCombined;
  });

  // --- 2. PROPERTIES FORM REGULAR STATES ---
  const [pEditId, setPEditId] = useState(null);
  const [pTitle, setPTitle] = useState("");
  const [pCategory, setPCategory] = useState("goa");
  const [pLocation, setPLocation] = useState("");
  const [pPrice, setPPrice] = useState("");
  const [pDuration, setPDuration] = useState("1 night");
  const [pImg1, setPImg1] = useState("");
  const [pImg2, setPImg2] = useState("");
  const [pImg3, setPImg3] = useState("");
  const [pMessage, setPMessage] = useState("");

  // --- 3. EXPERIENCES STATES WITH HOSTS LABELS ---
  const [eEditId, setEEditId] = useState(null);
  const [eTitle, setETitle] = useState("");
  const [eHosts, setEHosts] = useState("");
  const [ePrice, setEPrice] = useState("");
  const [eImg, setEImg] = useState("");
  const [eImg2, setEImg2] = useState("");
  const [eImg3, setEImg3] = useState("");
  const [eImg4, setEImg4] = useState("");
  const [eMessage, setEMessage] = useState("");

  // --- 4. PROPERTY FORM HANDLER ---
  const handlePropertySubmit = (e) => {
    e.preventDefault();
    const propertyObj = {
      id: pEditId || `prop-${Date.now()}`,
      category: pCategory,
      title: pTitle.trim(),
      location: pLocation.trim(),
      price: pPrice.trim().startsWith("₹")
        ? pPrice.trim()
        : `₹${pPrice.trim()}`,
      duration: pDuration,
      rating: "5.0",
      isGuestFavourite: true,
      image: pImg1.trim() || "https://unsplash.com",
      img2: pImg2.trim(),
      img3: pImg3.trim(),
      facilities: ["Free Wi-Fi", "Air Conditioning", "Admin Managed Stay"],
    };
    onSaveProperty(propertyObj, !!pEditId);
    setPMessage(
      pEditId
        ? "✅ Property Updated Successfully!"
        : "🎉 New Property Published Live!",
    );
    setPEditId(null);
    setPTitle("");
    setPCategory("goa");
    setPLocation("");
    setPPrice("");
    setPDuration("1 night");
    setPImg1("");
    setPImg2("");
    setPImg3("");
    setTimeout(() => setPMessage(""), 4000);
  };

  const loadPropertyToEdit = (item) => {
    setPEditId(item.id);
    setPTitle(item.title);
    setPCategory(item.category);
    setPLocation(item.location);
    setPPrice(item.price);
    setPDuration(item.duration);
    setPImg1(item.image);
    setPImg2(item.img2 || "");
    setPImg3(item.img3 || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // --- 5. EXPERIENCE FORM HANDLER WITH HOSTS AND 4 IMAGES ---
  const handleExperienceSubmit = (e) => {
    e.preventDefault();
    const imagesArray = [
      eImg.trim() || "https://unsplash.com",
      eImg2.trim() || eImg.trim(),
      eImg3.trim() || eImg.trim(),
      eImg4.trim() || eImg.trim(),
    ];

    const experienceObj = {
      id: eEditId || `exp-${Date.now()}`,
      title: eTitle.trim(),
      hosts: eHosts.trim() || "Aryan & Team",
      hostName: eHosts.trim() || "Aryan & Team",
      price: ePrice.trim().startsWith("₹")
        ? ePrice.trim()
        : `₹${ePrice.trim()}`,
      images: imagesArray,
      image: imagesArray,
      img: imagesArray,
      duration: "Flexible",
      rating: "5.0",
      whatYouDo: [
        {
          title: "Meetup Group Core",
          text: "Immersive local tour insights with seasoned expert handlers.",
        },
        {
          title: "Refreshments & Kits",
          text: "Operational kits and safety gear arrangements fully completed.",
        },
      ],
    };

    onSaveExperience(experienceObj, !!eEditId);
    setEMessage(
      eEditId
        ? "✅ Experience Updated Successfully!"
        : "🎉 New Experience Published Live!",
    );
    setEEditId(null);
    setETitle("");
    setEHosts("");
    setEPrice("");
    setEImg("");
    setEImg2("");
    setEImg3("");
    setEImg4("");
    setTimeout(() => setEMessage(""), 4000);
  };

  const loadExperienceToEdit = (item) => {
    setEEditId(item.id);
    setETitle(item.title);
    setEHosts(item.hosts || item.hostName || "");
    setEPrice(item.price);
    setEImg(Array.isArray(item.images) ? item.images : item.image || "");
    setEImg2(Array.isArray(item.images) ? item.images : "");
    setEImg3(Array.isArray(item.images) ? item.images : "");
    setEImg4(Array.isArray(item.images) ? item.images : "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="admin-page-root">
      <Header
        activeTab="admin"
        user={user}
        onLogout={onLogout}
        onLoginSuccess={onLoginSuccess}
        favouritesCount={favouritesCount}
      />
      <div className="admin-main-container">
        <h1 className="admin-main-title">MahtoStays HQ Central Command 👑</h1>
        <p className="admin-sub">
          Manage client booking ecosystems, users, properties, and experiences
          data loops.
        </p>
        {/* TOP FORMS DATA LAYOUT WRAPPERS GRID */}
        <div className="admin-grid-layout">
          {/* A. PROPERTIES CREATION PANEL */}
          <div className="admin-card-box">
            <h3>
              {pEditId
                ? "📝 Edit Property Details"
                : "🏠 Add New Holiday Property"}
            </h3>
            <hr />
            <form onSubmit={handlePropertySubmit} className="admin-form-stack">
              <div className="admin-input-group">
                <label>Property Name / Title</label>
                <input
                  type="text"
                  placeholder="e.g. Luxury Beachside Villa"
                  value={pTitle}
                  onChange={(e) => setPTitle(e.target.value)}
                  required
                />
              </div>
              <div className="admin-input-row-split">
                <div className="admin-input-group">
                  <label>Row Section Category</label>
                  <select
                    value={pCategory}
                    onChange={(e) => setPCategory(e.target.value)}
                  >
                    <option value="goa">North Goa</option>
                    <option value="lonavala">Lonavala</option>
                    <option value="manali">Manali</option>
                    <option value="ooty">Ooty</option>
                    <option value="udaipur">Udaipur</option>
                  </select>
                </div>
                <div className="admin-input-group">
                  <label>City / Location Text</label>
                  <input
                    type="text"
                    placeholder="e.g. Goa"
                    value={pLocation}
                    onChange={(e) => setPLocation(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="admin-input-row-split">
                <div className="admin-input-group">
                  <label>Price (₹)</label>
                  <input
                    type="text"
                    placeholder="e.g. 8,500"
                    value={pPrice}
                    onChange={(e) => setPPrice(e.target.value)}
                    required
                  />
                </div>
                <div className="admin-input-group">
                  <label>Duration</label>
                  <input
                    type="text"
                    placeholder="e.g. 1 night"
                    value={pDuration}
                    onChange={(e) => setPDuration(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="admin-images-fields-stack">
                <div className="admin-input-group">
                  <label>Main Showcase Image URL</label>
                  <input
                    type="text"
                    placeholder="Paste Main Image Link"
                    value={pImg1}
                    onChange={(e) => setPImg1(e.target.value)}
                    required
                  />
                </div>
                <div className="admin-input-group">
                  <label>Interior Thumbnail Image 2 URL (Optional)</label>
                  <input
                    type="text"
                    placeholder="Paste Thumbnail Link 1"
                    value={pImg2}
                    onChange={(e) => setPImg2(e.target.value)}
                  />
                </div>
                <div className="admin-input-group">
                  <label>Interior Thumbnail Image 3 URL (Optional)</label>
                  <input
                    type="text"
                    placeholder="Paste Thumbnail Link 2"
                    value={pImg3}
                    onChange={(e) => setPImg3(e.target.value)}
                  />
                </div>
              </div>
              {pMessage && (
                <div className="admin-success-alert">{pMessage}</div>
              )}
              <button type="submit" className="admin-submit-btn">
                {pEditId ? "Update Listing Changes" : "Publish Property Stay"}
              </button>
            </form>
          </div>

          {/* B. EXPERIENCES CREATION PANEL */}
          <div className="admin-card-box">
            <h3>
              {eEditId
                ? "📝 Edit Experience Details"
                : "🎡 Add New Local Experience"}
            </h3>
            <hr />
            <form
              onSubmit={handleExperienceSubmit}
              className="admin-form-stack"
            >
              <div className="admin-input-group">
                <label>Experience Title</label>
                <input
                  type="text"
                  placeholder="e.g. Scuba Diving at Grand Island"
                  value={eTitle}
                  onChange={(e) => setETitle(e.target.value)}
                  required
                />
              </div>
              <div className="admin-input-row-split">
                <div className="admin-input-group">
                  <label>Host / Organizer Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Aryan & Team"
                    value={eHosts}
                    onChange={(e) => setEHosts(e.target.value)}
                    required
                  />
                </div>
                <div className="admin-input-group">
                  <label>Price (₹)</label>
                  <input
                    type="text"
                    placeholder="e.g. 3,200"
                    value={ePrice}
                    onChange={(e) => setEPrice(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="admin-images-fields-stack">
                <div className="admin-input-group">
                  <label>Main Showcase Image URL</label>
                  <input
                    type="text"
                    placeholder="Paste Main Image Link"
                    value={eImg}
                    onChange={(e) => setEImg(e.target.value)}
                    required
                  />
                </div>
                <div className="admin-input-group">
                  <label>Experience Image 2 URL</label>
                  <input
                    type="text"
                    placeholder="Paste Image 2 Link"
                    value={eImg2}
                    onChange={(e) => setEImg2(e.target.value)}
                  />
                </div>
                <div className="admin-input-group">
                  <label>Experience Image 3 URL</label>
                  <input
                    type="text"
                    placeholder="Paste Image 3 Link"
                    value={eImg3}
                    onChange={(e) => setEImg3(e.target.value)}
                  />
                </div>
                <div className="admin-input-group">
                  <label>Experience Image 4 URL</label>
                  <input
                    type="text"
                    placeholder="Paste Image 4 Link"
                    value={eImg4}
                    onChange={(e) => setEImg4(e.target.value)}
                  />
                </div>
              </div>

              {eMessage && (
                <div className="admin-success-alert">{eMessage}</div>
              )}
              <button
                type="submit"
                className="admin-submit-btn"
                style={{ backgroundColor: "#222" }}
              >
                {eEditId ? "Update Experience" : "Publish Experience"}
              </button>
            </form>
          </div>
        </div>
        {/* LOWER DATABASE TABLES DATAGRIDS */}
        <div className="admin-bottom-database-wrapper">
          {/* --- SWAP 1: REGISTERED USERS CONSOLE TOP TIERS --- */}
          <div className="admin-manage-table-card full-width-table-card">
            <h3>Registered Active Users Console ({usersList.length})</h3>
            <div className="admin-users-list-wrapper">
              {usersList.length > 0 ? (
                usersList.map((u, idx) => (
                  <div key={idx} className="admin-user-row-item">
                    <span className="user-avatar-icon">👤</span>
                    <div className="user-details-stub">
                      <strong>{u.name || "MahtoStays Customer"}</strong>
                      <p>
                        Email Account: {u.email} | System User Handle:{" "}
                        <span className="highlight-username">
                          @{u.username || "none"}
                        </span>
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ margin: 0, color: "#717171", fontSize: "14px" }}>
                  No client accounts registered in data nodes yet.
                </p>
              )}
            </div>
          </div>

          {/* --- SWAP 2: LIVE BOOKINGS RECEIPTS MONITOR PANEL FIXED --- */}
          <div className="admin-manage-table-card full-width-table-card">
            <h3>
              Live Order Bookings Receipts Monitor Panel (
              {globalBookingsList.length})
            </h3>
            <div className="table-responsive-scrollbox">
              <table className="admin-core-data-table">
                <thead>
                  <tr>
                    <th>Receipt ID</th>
                    <th>Customer Email</th>
                    <th>Stay / Experience Name</th>
                    <th>Price Paid</th>
                    <th>Booking Dates / Details</th>
                  </tr>
                </thead>
                <tbody>
                  {globalBookingsList.length > 0 ? (
                    globalBookingsList.map((order, idx) => {
                      const finalItemTitle =
                        order.title ||
                        order.propertyName ||
                        order.experienceName ||
                        "Premium Stay Package";
                      return (
                        <tr key={order.id || idx}>
                          <td>
                            <span className="table-badge category-badge">
                              #
                              {order.id
                                ? order.id.toString().substring(0, 8)
                                : `ORD-${idx}`}
                            </span>
                          </td>
                          <td>
                            <strong>{order.customerEmail}</strong>
                          </td>
                          <td>
                            <span style={{ fontWeight: "600" }}>
                              {finalItemTitle}
                            </span>
                          </td>
                          <td>
                            <span className="table-badge price-badge">
                              {order.price || "₹3,500"}
                            </span>
                          </td>
                          <td>
                            <p
                              style={{
                                margin: 0,
                                fontSize: "13px",
                                color: "#222",
                              }}
                            >
                              📅 Check-In:{" "}
                              {order.checkIn || order.date || "N/A"}
                            </p>
                            <p
                              style={{
                                margin: 0,
                                fontSize: "12px",
                                color: "#717171",
                              }}
                            >
                              Guests Count: {order.guests || "1 Guest"}
                            </p>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan="5"
                        style={{
                          textAlign: "center",
                          color: "#717171",
                          padding: "24px",
                        }}
                      >
                        No active user bookings or reservations captured in
                        database arrays yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. PROPERTIES DATA TABLE */}
          <div className="admin-manage-table-card">
            <h3>Active Property Database ({propertiesList.length})</h3>
            <div className="table-responsive-scrollbox">
              <table className="admin-core-data-table">
                <thead>
                  <tr>
                    <th>Showcase</th>
                    <th>Title Name</th>
                    <th>Target Row</th>
                    <th>Price</th>
                    <th>Operations</th>
                  </tr>
                </thead>
                <tbody>
                  {propertiesList.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <img
                          src={item.image}
                          className="table-row-thumb-pic"
                          alt="thumb"
                        />
                      </td>
                      <td>
                        <strong>{item.title}</strong>
                        <p
                          style={{
                            margin: "2px 0 0 0",
                            color: "#717171",
                            fontSize: "12px",
                          }}
                        >
                          📍 {item.location}
                        </p>
                      </td>
                      <td>
                        <span className="table-badge category-badge">
                          {item.category.toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <span className="table-badge price-badge">
                          {item.price}
                        </span>
                      </td>
                      <td>
                        <div className="table-action-buttons-row">
                          <button
                            className="tb-btn tb-edit-btn"
                            onClick={() => loadPropertyToEdit(item)}
                          >
                            Edit
                          </button>
                          <button
                            className="tb-btn tb-delete-btn"
                            onClick={() => {
                              if (window.confirm("❌ Delete permanently?"))
                                onDeleteProperty(item.id);
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4. EXPERIENCES DATA TABLE */}
          <div className="admin-manage-table-card">
            <h3>Active Experiences Database ({experiencesList.length})</h3>
            <div className="table-responsive-scrollbox">
              <table className="admin-core-data-table">
                <thead>
                  <tr>
                    <th>Showcase</th>
                    <th>Experience Title</th>
                    <th>Hosts</th>
                    <th>Price</th>
                    <th>Operations</th>
                  </tr>
                </thead>
                <tbody>
                  {experiencesList.map((item) => {
                    const rowThumb =
                      Array.isArray(item.images) && item.images.length > 0
                        ? item.images[0]
                        : item.image || item.img;
                    return (
                      <tr key={item.id}>
                        <td>
                          <img
                            src={rowThumb || "https://unsplash.com"}
                            className="table-row-thumb-pic"
                            alt="thumb"
                          />
                        </td>
                        <td>
                          <strong>{item.title}</strong>
                        </td>
                        <td>
                          <span>
                            {item.hosts || item.hostName || "Aryan & Team"}
                          </span>
                        </td>
                        <td>
                          <span className="table-badge price-badge">
                            {item.price}
                          </span>
                        </td>
                        <td>
                          <div className="table-action-buttons-row">
                            <button
                              className="tb-btn tb-edit-btn"
                              onClick={() => loadExperienceToEdit(item)}
                            >
                              Edit
                            </button>
                            <button
                              className="tb-btn tb-delete-btn"
                              onClick={() => {
                                if (window.confirm("❌ Delete permanently?"))
                                  onDeleteExperience(item.id);
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>{" "}
        {/* admin-bottom-database-wrapper closing */}
      </div>{" "}
      {/* admin-main-container closing */}
      <Footer />
    </div>
  );
}
