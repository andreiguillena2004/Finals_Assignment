import { useState } from 'react';
import { useForm } from 'react-hook-form';
import Modal from './Modal';

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

const SimpleForm = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = (data: ContactFormData) => {
    setSubmittedName(data.name);
    setIsModalOpen(true);
    reset(); // Clear the form after submission
  };

  return (
    <>
      <div className="glass" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Send a Message</h3>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="name">Sender Name</label>
            <input
              type="text"
              id="name"
              className={`form-control ${errors.name ? 'error' : ''}`}
              placeholder="Your Name"
              {...register('name', { required: 'Sender Name is required' })}
            />
            {errors.name && <span className="error-text">{errors.name.message}</span>}
          </div>
          
          <div className="form-group">
            <label className="form-label" htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              className={`form-control ${errors.email ? 'error' : ''}`}
              placeholder="your@email.com"
              {...register('email', { 
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address'
                }
              })}
            />
            {errors.email && <span className="error-text">{errors.email.message}</span>}
          </div>
          
          <div className="form-group">
            <label className="form-label" htmlFor="message">Message</label>
            <textarea
              id="message"
              className={`form-control ${errors.message ? 'error' : ''}`}
              placeholder="How can we help you?"
              {...register('message', { 
                required: 'Message is required',
                minLength: { value: 10, message: 'Message must be at least 10 characters' }
              })}
            ></textarea>
            {errors.message && <span className="error-text">{errors.message.message}</span>}
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Send Message
          </button>
        </form>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Message Sent!"
        message={`Thank you, ${submittedName}. We have received your message and will get back to you shortly.`}
      />
    </>
  );
};

export default SimpleForm;
