import React from "react";
import { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      setMessage(data.message || "Thank you for subscribing!");
      setEmail("");
    } catch (error) {
      console.error(error);
      setMessage("Error sending email. Try again later.");
    }
  };

  return (
    <div style={{ textAlign: "center", backgroundColor: "#f4f4f4", padding: "20px" }}>
      <h3>SIGN UP FOR OUR DAILY INSIDER</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Subscribe</button>
      </form>
      <p>{message}</p>
    </div>
  );
};

export default Newsletter;
