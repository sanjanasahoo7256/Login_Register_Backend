import React, { useState } from "react";
import { Link } from "react-router-dom";

function Forgot() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [step, setStep] = useState(1); // 1 = enter email, 2 = verify OTP
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Simulate sending OTP
  const handleSendOtp = (e) => {
    e.preventDefault();

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Invalid email address");
      return;
    }

    setError("");
    const otpGenerated = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otpGenerated);
    console.log("Simulated OTP sent to email:", otpGenerated); // In real scenario, send via backend email service
    setStep(2); // Move to OTP verification step
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp === generatedOtp) {
      setSuccess("OTP verified successfully!");
      setError("");
      // Here you can redirect to reset password page or login
    } else {
      setError("Invalid OTP. Please try again.");
      setSuccess("");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {step === 1 && (
          <>
            <h2 style={styles.title}>Forgot Password</h2>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />

            <button style={styles.button} onClick={handleSendOtp}>
              Send OTP
            </button>

            <p style={styles.text}>
              <Link to="/login" style={styles.link}>
                Back to Login
              </Link>
            </p>
          </>
        )}

        {step === 2 && (
          <>
            <h2 style={styles.title}>Verify OTP</h2>

            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              style={styles.input}
              required
            />

            <button style={styles.button} onClick={handleVerifyOtp}>
              Verify OTP
            </button>

            <p style={{ ...styles.text, fontSize: "13px" }}>
              Didn't receive OTP?{" "}
              <button
                style={{ ...styles.link, border: "none", background: "none", cursor: "pointer" }}
                onClick={handleSendOtp}
              >
                Resend OTP
              </button>
            </p>
          </>
        )}

        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
        {success && <p style={{ color: "green", marginTop: "10px" }}>{success}</p>}
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
  },
  card: {
    width: "350px",
    padding: "30px",
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  title: { marginBottom: "20px", color: "#333" },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#ffc107",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer",
  },
  text: {
    marginTop: "15px",
    fontSize: "14px",
  },
  link: {
    color: "#667eea",
    fontWeight: "bold",
    textDecoration: "none",
  },
};

export default Forgot;
