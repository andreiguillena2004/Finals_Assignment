const ContactDetails = () => {
  return (
    <div className="contact-details glass" style={{ padding: '2rem' }}>
      <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Get in Touch</h3>
      
      <div className="contact-info-item">
        <div className="contact-icon">📍</div>
        <div>
          <h4 style={{ marginBottom: '0.5rem' }}>Our Location</h4>
          <p className="feature-desc">123 Innovation Drive<br/>Tech City, TC 90210</p>
        </div>
      </div>
      
      <div className="contact-info-item">
        <div className="contact-icon">✉️</div>
        <div>
          <h4 style={{ marginBottom: '0.5rem' }}>Email Us</h4>
          <p className="feature-desc">hello@a1project.com<br/>support@a1project.com</p>
        </div>
      </div>
      
      <div className="contact-info-item">
        <div className="contact-icon">📞</div>
        <div>
          <h4 style={{ marginBottom: '0.5rem' }}>Call Us</h4>
          <p className="feature-desc">+1 (555) 123-4567<br/>Mon-Fri, 9am-6pm EST</p>
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;
