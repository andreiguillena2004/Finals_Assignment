import { Link } from 'react-router-dom';

const CallToAction = () => {
  return (
    <section className="section cta-section">
      <div className="container">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Transform Your Web Experience?</h2>
          <p className="cta-desc">
            Join thousands of developers building the future of the web with our modern architecture.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Start Your Journey
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
