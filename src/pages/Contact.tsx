import PageHeader from '../components/PageHeader';
import ContactDetails from '../components/ContactDetails';
import SimpleForm from '../components/SimpleForm';

const Contact = () => {
  return (
    <div className="page-content animate-fade-in">
      <PageHeader 
        title="Contact Us" 
        description="Have a question or want to work together? We'd love to hear from you." 
      />
      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <ContactDetails />
            <SimpleForm />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
