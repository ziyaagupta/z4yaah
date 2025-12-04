import React from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* About Section */}
        <div style={styles.section}>
          <h3 style={styles.heading}>BurgerHub</h3>
          <p style={styles.text}>
            Serving the juiciest burgers with passion since 2023. Taste the
            difference at BurgerHub.
          </p>
        </div>

        {/* Quick Links */}
        <div style={styles.section}>
          <h4 style={styles.subHeading}>Quick Links</h4>
          <ul style={styles.list}>
            <li><a href="#menu" style={styles.link}>Menu</a></li>
            <li><a href="#about" style={styles.link}>About Us</a></li>
            <li><a href="#contact" style={styles.link}>Contact</a></li>
            <li><a href="#faq" style={styles.link}>FAQ</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div style={styles.section}>
          <h4 style={styles.subHeading}>Contact Us</h4>
          <p style={styles.text}>123 Burger Lane, Food City</p>
          <p style={styles.text}>Phone: (123) 456-7890</p>
          <p style={styles.text}>Email: info@burgerhub.com</p>
        </div>

        {/* Social Media */}
        <div style={styles.section}>
          <h4 style={styles.subHeading}>Follow Us</h4>
          <div style={styles.socialIcons}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={styles.socialLink} aria-label="Facebook">
              <i className="fab fa-facebook-f" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={styles.socialLink} aria-label="Twitter">
              <i className="fab fa-twitter" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={styles.socialLink} aria-label="Instagram">
              <i className="fab fa-instagram" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={styles.socialLink} aria-label="LinkedIn">
              <i className="fab fa-linkedin-in" />
            </a>
          </div>
        </div>
      </div>

      <div style={styles.copyRight}>
        &copy; {new Date().getFullYear()} BurgerHub. All rights reserved.
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: "#000",
    color: "#fff",
    padding: "3rem 1.5rem 1rem",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    animation: "fadeIn 1.5s ease forwards",
    opacity: 0,
    animationFillMode: "forwards",
  },
  container: {
    maxWidth: "1100px",
    margin: "auto",
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: "2rem",
  },
  section: {
    flex: "1 1 220px",
    minWidth: "220px",
  },
  heading: {
    fontSize: "1.8rem",
    fontWeight: "bold",
    marginBottom: "1rem",
    letterSpacing: "2px",
  },
  subHeading: {
    fontSize: "1.3rem",
    marginBottom: "1rem",
    fontWeight: "600",
    borderBottom: "2px solid #b27e3b",
    paddingBottom: "0.3rem",
    width: "fit-content",
  },
  text: {
    fontSize: "0.95rem",
    lineHeight: "1.6",
    marginBottom: "0.6rem",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  link: {
    color: "#b27e3b",
    textDecoration: "none",
    display: "block",
    marginBottom: "0.6rem",
    transition: "color 0.3s ease",
  },
  socialIcons: {
    display: "flex",
    gap: "15px",
  },
  socialLink: {
    color: "#b27e3b",
    fontSize: "1.5rem",
    transition: "color 0.3s ease",
    textDecoration: "none",
  },
  copyRight: {
    textAlign: "center",
    fontSize: "0.85rem",
    marginTop: "2rem",
    color: "#777",
  },
  // You can add more styles or media queries below
};

/* Add simple fade-in keyframe animation with vanilla CSS */
const styleSheet = document.styleSheets[0];
const keyframes =
  `@keyframes fadeIn {
    to { opacity: 1; }
  }`;
styleSheet.insertRule(keyframes, styleSheet.cssRules.length);

export default Footer;