import React from "react";

function Footer() {
  return (
    <footer style={{ background: "#397678", color: "#000", padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px", paddingLeft: "60px", paddingRight: "60px" }}>
        <div>
          <h3 style={{ marginBottom: "10px"}}>Explore</h3>
          <div style={{cursor: "pointer"}}>
          <p>Home</p>
          <p>Questions</p>
          <p>Articles</p>
          <p>Tutorials</p>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: "10px" }}>Support</h3>
          <div style={{cursor: "pointer"}}>
          <p>FAQs</p>
          <p>Help</p>
          <p>Contact Us</p>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: "10px" }}>Stay connected</h3>
          <div style={{ display: "flex", gap: "10px", cursor: "pointer"}}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png" alt="Facebook" style={{ width: "30px" }}/>
            <img src="https://logos-world.net/wp-content/uploads/2020/04/Twitter-Logo.png" alt="Twitter" style={{ width: "40px" }} />
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="Instagram" style={{ width: "30px" }} />
          </div>
        </div>
      </div>

      <div style={{ textAlign: "center", paddingTop: "15px", fontSize: "14px" }}>
        <h3 style={{ margin: "5px" }}>DEV@Deakin 2025</h3>
        <div style={{ display: "flex", justifyContent: "center", gap: "15px", cursor: "pointer" }}>
          <p>Privacy Policy</p>
          <p>Terms</p>
          <p>Code of Conduct</p>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
