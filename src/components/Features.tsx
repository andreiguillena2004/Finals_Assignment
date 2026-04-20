const Features = () => {
  const features = [
    {
      id: 1,
      title: 'Lightning Fast',
      description: 'Built with Vite and React for incredible performance and optimized bundle sizes.',
      icon: '⚡'
    },
    {
      id: 2,
      title: 'Modern Design',
      description: 'Sleek, dark mode aesthetics with glassmorphism and subtle animations.',
      icon: '✨'
    },
    {
      id: 3,
      title: 'Fully Responsive',
      description: 'Looks perfect on all devices, from large desktop screens to mobile phones.',
      icon: '📱'
    }
  ];

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Why Choose Us</h2>
        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.id} className="feature-card glass">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
