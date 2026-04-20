const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="gradient-text">A1 Project</h3>
            <p>A modern web application built with React, TypeScript, and Vite showcasing beautiful UI design.</p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <p>Home</p>
            <p>About Us</p>
            <p>Contact</p>
          </div>
          <div className="footer-section">
            <h3>Connect</h3>
            <p>Twitter</p>
            <p>GitHub</p>
            <p>LinkedIn</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} A1 Project. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
