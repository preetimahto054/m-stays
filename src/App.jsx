import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Header from "./Header";
import SearchBar from "./SearchBar";
import SearchDetails from "./SearchDetails";
import PropertySection from "./PropertySection";
import PropertyDetails from "./PropertyDetails";
import ExperienceSection from "./ExperienceSection";
import ExperienceDetails from "./ExperienceDetails";
import Favourites from "./Favourites";
import MyBookings from "./MyBookings";
import AdminPanel from "./AdminPanel";
import Footer from "./Footer";
import { propertiesData } from "./propertiesData";
import { experiencesData } from "./experiencesData";

function Home({
  user,
  onLogout,
  onLoginSuccess,
  favourites,
  onToggleLike,
  customProperties,
  customExperiences,
}) {
  const [activeTab, setActiveTab] = useState("homes");

  const scrollToExperiences = () => {
    setActiveTab("experiences");
    const expElement = document.getElementById("experiences-block-section");
    if (expElement) {
      expElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const selectHomeTab = () => {
    setActiveTab("homes");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Header
        activeTab={activeTab}
        onHomeClick={selectHomeTab}
        onExperiencesClick={scrollToExperiences}
        user={user}
        onLogout={onLogout}
        onLoginSuccess={onLoginSuccess}
        favouritesCount={favourites.length}
      />
      <SearchBar />

      {/* Target category mapping sets */}
      <PropertySection
        title="Popular homes in North Goa"
        category="goa"
        favourites={favourites}
        onToggleLike={onToggleLike}
        customProperties={customProperties}
      />
      <PropertySection
        title="Available in Lonavala this weekend"
        category="lonavala"
        favourites={favourites}
        onToggleLike={onToggleLike}
        customProperties={customProperties}
      />
      <PropertySection
        title="Stay in Manali"
        category="manali"
        favourites={favourites}
        onToggleLike={onToggleLike}
        customProperties={customProperties}
      />
      <PropertySection
        title="Charming stays in Ooty"
        category="ooty"
        favourites={favourites}
        onToggleLike={onToggleLike}
        customProperties={customProperties}
      />
      <PropertySection
        title="Royal villas in Udaipur / Jaipur"
        category="udaipur"
        favourites={favourites}
        onToggleLike={onToggleLike}
        customProperties={customProperties}
      />

      <div id="experiences-block-section">
        {/* CRUCIAL SYNC FIXED: Passes the explicit customExperiences to the section tab row layout */}
        <ExperienceSection customExperiences={customExperiences} />
      </div>

      <Footer />
    </>
  );
}

function App() {
  const [user, setUser] = useState(() => {
    const activeSession = localStorage.getItem("active_user_session");
    return activeSession ? JSON.parse(activeSession) : null;
  });

  const [favourites, setFavourites] = useState(() => {
    const activeSession = localStorage.getItem("active_user_session");
    if (activeSession) {
      const parsedUser = JSON.parse(activeSession);
      const savedFavs = localStorage.getItem(`favs_${parsedUser.email}`);
      return savedFavs ? JSON.parse(savedFavs) : [];
    }
    return [];
  });

  // --- COMPACT STORAGE DISK ENGINES (CRASH-PROOF MERGING) ---
  const [liveProperties, setLiveProperties] = useState(() => {
    const savedAdminProps = localStorage.getItem(
      "mahtostays_global_properties_v2",
    );
    if (savedAdminProps) return JSON.parse(savedAdminProps);
    localStorage.setItem(
      "mahtostays_global_properties_v2",
      JSON.stringify(propertiesData),
    );
    return [...propertiesData];
  });

  const [liveExperiences, setLiveExperiences] = useState(() => {
    const savedAdminExps = localStorage.getItem(
      "mahtostays_global_experiences_v2",
    );
    if (savedAdminExps) return JSON.parse(savedAdminExps);
    localStorage.setItem(
      "mahtostays_global_experiences_v2",
      JSON.stringify(experiencesData),
    );
    return [...experiencesData];
  });

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem("active_user_session", JSON.stringify(userData));
    const savedFavs = localStorage.getItem(`favs_${userData.email}`);
    setFavourites(savedFavs ? JSON.parse(savedFavs) : []);
  };

  const handleLogout = () => {
    setUser(null);
    setFavourites([]);
    localStorage.removeItem("active_user_session");
  };

  const handleToggleLike = (propertyId) => {
    if (!user) return;
    if (user.email === "admin@mahtostays.com") {
      alert(
        "🔒 Admin accounts are restricted from booking or liking properties! Please use a regular customer account.",
      );
      return;
    }

    let updatedFavs = [...favourites];
    if (updatedFavs.includes(propertyId)) {
      updatedFavs = updatedFavs.filter((id) => id !== propertyId);
    } else {
      updatedFavs.push(propertyId);
    }
    setFavourites(updatedFavs);
    localStorage.setItem(`favs_${user.email}`, JSON.stringify(updatedFavs));
  };

  // --- CRUD OPERATORS CORE FUNCTIONS FIXED ---
  const handleSaveProperty = (propertyObj, isEditMode = false) => {
    let updatedList;
    if (isEditMode) {
      updatedList = liveProperties.map((p) =>
        p.id === propertyObj.id ? propertyObj : p,
      );
    } else {
      updatedList = [...liveProperties, propertyObj];
    }
    setLiveProperties(updatedList);
    localStorage.setItem(
      "mahtostays_global_properties_v2",
      JSON.stringify(updatedList),
    );
  };

  const handleDeleteProperty = (propertyId) => {
    const updatedList = liveProperties.filter((p) => p.id !== propertyId);
    setLiveProperties(updatedList);
    localStorage.setItem(
      "mahtostays_global_properties_v2",
      JSON.stringify(updatedList),
    );
  };

  const handleSaveExperience = (experienceObj, isEditMode = false) => {
    let updatedList;
    if (isEditMode) {
      updatedList = liveExperiences.map((e) =>
        e.id === experienceObj.id ? experienceObj : e,
      );
    } else {
      updatedList = [...liveExperiences, experienceObj];
    }
    setLiveExperiences(updatedList);
    localStorage.setItem(
      "mahtostays_global_experiences_v2",
      JSON.stringify(updatedList),
    );
  };

  const handleDeleteExperience = (experienceId) => {
    const updatedList = liveExperiences.filter((e) => e.id !== experienceId);
    setLiveExperiences(updatedList);
    localStorage.setItem(
      "mahtostays_global_experiences_v2",
      JSON.stringify(updatedList),
    );
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              user={user}
              onLogout={handleLogout}
              onLoginSuccess={handleLoginSuccess}
              favourites={favourites}
              onToggleLike={handleToggleLike}
              customProperties={liveProperties}
              customExperiences={liveExperiences}
            />
          }
        />

        <Route path="/search-details" element={<SearchDetails />} />

        <Route
          path="/favourites"
          element={
            user ? (
              <Favourites
                user={user}
                onLogout={handleLogout}
                onLoginSuccess={handleLoginSuccess}
                favourites={favourites}
                onToggleLike={handleToggleLike}
              />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route
          path="/bookings"
          element={
            user ? (
              <MyBookings
                user={user}
                onLogout={handleLogout}
                onLoginSuccess={handleLoginSuccess}
                favouritesCount={favourites.length}
              />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route
          path="/admin-command"
          element={
            user && user.email === "admin@mahtostays.com" ? (
              <AdminPanel
                user={user}
                onLogout={handleLogout}
                onLoginSuccess={handleLoginSuccess}
                favouritesCount={favourites.length}
                propertiesList={liveProperties}
                experiencesList={liveExperiences}
                onSaveProperty={handleSaveProperty}
                onDeleteProperty={handleDeleteProperty}
                onSaveExperience={handleSaveExperience}
                onDeleteExperience={handleDeleteExperience}
              />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route
          path="/property/:id"
          element={
            <>
              <Header
                user={user}
                onLogout={handleLogout}
                onLoginSuccess={handleLoginSuccess}
                favouritesCount={favourites.length}
              />
              <PropertyDetails user={user} />
            </>
          }
        />
        <Route
          path="/experience/:id"
          element={
            <>
              <Header
                user={user}
                onLogout={handleLogout}
                onLoginSuccess={handleLoginSuccess}
                favouritesCount={favourites.length}
              />
              <ExperienceDetails />
            </>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
