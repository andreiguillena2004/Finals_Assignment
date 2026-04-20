import ErrorBanner from '../components/ErrorBanner';

const NotFound = () => {
  return (
    <div className="page-content animate-fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div className="container" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <ErrorBanner />
      </div>
    </div>
  );
};

export default NotFound;
