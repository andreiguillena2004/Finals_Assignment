const SimpleForm = () => {
  return (
    <div className="glass" style={{ padding: '2rem' }}>
      <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Send a Message</h3>
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="form-group">
          <label className="form-label" htmlFor="name">Name</label>
          <input type="text" id="name" className="form-control" placeholder="Your Name" />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="email">Email</label>
          <input type="email" id="email" className="form-control" placeholder="your@email.com" />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="message">Message</label>
          <textarea id="message" className="form-control" placeholder="How can we help you?"></textarea>
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
      </form>
    </div>
  );
};

export default SimpleForm;
