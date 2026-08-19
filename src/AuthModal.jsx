import { useState } from "react";
import "./AuthModal.css";

export default function AuthModal({
  isOpen,
  onClose,
  initialMode = "login",
  onLoginSuccess,
}) {
  const [isLoginMode, setIsLoginMode] = useState(initialMode === "login");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [emailId, setEmailId] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });

  // Early return humesha saare hooks declare hone ke baad hona chahiye
  if (!isOpen) return null;

  const handleCustomClose = () => {
    setMessage({ text: "", type: "" });
    setIdentifier("");
    setPassword("");
    setName("");
    setUsername("");
    setEmailId("");
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    const userInput = identifier.trim().toLowerCase();

    if (isLoginMode) {
      // --- SUPER CONTROL: SECRET ADMIN MASTER DOOR INJECTION ---
      if (userInput === "admin@mahtostays.com" && password === "admin123") {
        setMessage({
          text: "✅ Access Granted, Welcome back Supreme Commander Admin!",
          type: "success",
        });
        setTimeout(() => {
          onLoginSuccess({
            name: "Supreme Admin",
            email: "admin@mahtostays.com",
          });
          handleCustomClose();
        }, 1000);
        return;
      }

      // Normal users standard fetch authentication lookup configurations loops
      const savedUserRaw = localStorage.getItem(userInput);
      if (!savedUserRaw) {
        setMessage({
          text: "❌ User does not exist with these details! Please sign up first.",
          type: "error",
        });
        return;
      }

      const userData = JSON.parse(savedUserRaw);
      if (userData.password !== password) {
        setMessage({
          text: "❌ Incorrect password! Please try again.",
          type: "error",
        });
        return;
      }

      setMessage({
        text: "✅ Login successful! Welcome back.",
        type: "success",
      });
      setTimeout(() => {
        onLoginSuccess({ name: userData.name, email: userData.email });
        handleCustomClose();
      }, 1000);
    } else {
      // SIGN UP REGULAR DATA SYSTEM STACKS FLOWS LOGIC
      const formattedEmail = emailId.trim().toLowerCase();
      const formattedUsername = username.trim().toLowerCase();

      if (
        userInput === "admin@mahtostays.com" ||
        formattedEmail === "admin@mahtostays.com"
      ) {
        alert(
          "🔒 Admin accounts mapping are globally restricted under code cores configurations.",
        );
        return;
      }

      if (
        localStorage.getItem(formattedEmail) ||
        localStorage.getItem(formattedUsername)
      ) {
        setMessage({
          text: "⚠️ Email or Username already registered! Switch to Log in.",
          type: "error",
        });
        return;
      }

      const newAccount = {
        name: name.trim(),
        username: formattedUsername,
        email: formattedEmail,
        password: password,
      };

      localStorage.setItem(formattedEmail, JSON.stringify(newAccount));
      localStorage.setItem(formattedUsername, JSON.stringify(newAccount));

      setMessage({
        text: "✅ Registration successful! Please switch to Log in tab below.",
        type: "success",
      });
      setName("");
      setUsername("");
      setIdentifier("");
      setPassword("");
      setEmailId("");
    }
  };

  return (
    <div className="auth-overlay-dim" onClick={handleCustomClose}>
      <div className="auth-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="auth-close-btn" onClick={handleCustomClose}>
          ✕
        </button>

        <h3 className="auth-modal-title">
          {isLoginMode ? "Log in to MahtoStays" : "Sign up on MahtoStays"}
        </h3>
        <hr className="auth-title-divider" />

        <form
          onSubmit={handleSubmit}
          className="auth-form-stack"
          autoComplete="off"
        >
          {/* SIGN UP EXTRA FIELDS */}
          {!isLoginMode && (
            <>
              <div className="auth-input-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="off"
                  required
                />
              </div>
              <div className="auth-input-group">
                <label>Username</label>
                <input
                  type="text"
                  placeholder="Choose a username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="off"
                  required
                />
              </div>
              <div className="auth-input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={emailId}
                  onChange={(e) => setEmailId(e.target.value)}
                  autoComplete="off"
                  required
                />
              </div>
            </>
          )}

          {/* LOGIN COMMON FIELD */}
          {isLoginMode && (
            <div className="auth-input-group">
              <label>Username or Email Address</label>
              <input
                type="text"
                placeholder="Enter username or email"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                autoComplete="username-or-email"
                required
              />
            </div>
          )}

          {/* PASSWORD FIELD */}
          <div className="auth-input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
          </div>

          {message.text && (
            <div className={`auth-response-message ${message.type}`}>
              {message.text}
            </div>
          )}

          <button type="submit" className="auth-submit-action-btn">
            {isLoginMode ? "Continue to Log in" : "Create Account"}
          </button>
        </form>

        <p className="auth-toggle-footer-text">
          {isLoginMode ? (
            <>
              No account here yet?{" "}
              <span
                className="auth-switch-link"
                onClick={() => {
                  setIsLoginMode(false);
                  setMessage({ text: "", type: "" });
                }}
              >
                Want to sign in / sign up
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                className="auth-switch-link"
                onClick={() => {
                  setIsLoginMode(true);
                  setMessage({ text: "", type: "" });
                }}
              >
                Log in instead
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
