import Hero from '../components/Hero';
import Features from '../components/Features';
import CallToAction from '../components/CallToAction';

const Home = () => {
  return (
    <div className="page-content animate-fade-in">
      <Hero />
      <Features />
      <CallToAction />
    </div>
  );
};

export default Home;
