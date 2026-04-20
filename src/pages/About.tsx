import PageHeader from '../components/PageHeader';
import Mission from '../components/Mission';
import Team from '../components/Team';

const About = () => {
  return (
    <div className="page-content animate-fade-in">
      <PageHeader 
        title="About Us" 
        description="Learn more about our mission, vision, and the passionate team behind the code." 
      />
      <Mission />
      <Team />
    </div>
  );
};

export default About;
