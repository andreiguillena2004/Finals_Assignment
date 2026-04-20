const Team = () => {
  const teamMembers = [
    { id: 1, name: 'Alex Rivera', role: 'Lead Designer', initial: 'A' },
    { id: 2, name: 'Sam Chen', role: 'Frontend Architect', initial: 'S' },
    { id: 3, name: 'Jordan Taylor', role: 'Product Manager', initial: 'J' },
  ];

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Meet the Team</h2>
        <div className="team-grid">
          {teamMembers.map((member) => (
            <div key={member.id} className="team-card glass">
              <div className="team-img-placeholder">{member.initial}</div>
              <h3 className="team-name">{member.name}</h3>
              <p className="team-role">{member.role}</p>
              <p className="feature-desc">Dedicated to building scalable and beautiful web experiences.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
