
import { useState } from 'react';

export default function Contact() {
  const initialForm = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  };

  const [formDetails, setFormDetails] = useState(initialForm);
  const [buttonText, setButtonText] = useState('Send');
  const [status, setStatus] = useState({});

  const onFormUpdate = (field, value) => {
    setFormDetails({ ...formDetails, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setButtonText('Sending...');

    setTimeout(() => {
      setButtonText('Send');
      setFormDetails(initialForm);
      setStatus({ success: true, message: 'Message sent successfully!' });
    }, 800);
  };

  return (
    <section className="contact-section" id="connect">
      <div className="container contact-grid">
        <div className="contact-illustration">
          <div className="floating-planet">🛸🪐👨‍🚀</div>
        </div>

        <div className="contact-form-box">
          <h2>Get In Touch</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <input
                type="text"
                value={formDetails.firstName}
                placeholder="First Name"
                onChange={(e) => onFormUpdate('firstName', e.target.value)}
                required
              />
              <input
                type="text"
                value={formDetails.lastName}
                placeholder="Last Name"
                onChange={(e) => onFormUpdate('lastName', e.target.value)}
                required
              />
            </div>

            <div className="form-row">
              <input
                type="email"
                value={formDetails.email}
                placeholder="Email Address"
                onChange={(e) => onFormUpdate('email', e.target.value)}
                required
              />
              <input
                type="tel"
                value={formDetails.phone}
                placeholder="Phone No."
                onChange={(e) => onFormUpdate('phone', e.target.value)}
              />
            </div>

            <textarea
              rows="5"
              value={formDetails.message}
              placeholder="Message"
              onChange={(e) => onFormUpdate('message', e.target.value)}
              required
            ></textarea>

            <button type="submit" className="send-btn">
              <span>{buttonText}</span>
            </button>

            {status.message && (
              <p className="form-status">{status.message}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}