
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="footer-section">
      <div className="container">
        {/* Newsletter Card */}
        <div className="newsletter-box">
          <div className="newsletter-text">
            <h3>Subscribe to our Newsletter<br />& Never miss latest updates</h3>
          </div>

          <form onSubmit={handleSubscribe} className="newsletter-form">
            <div className="newsletter-input-group">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                required
              />
              <button type="submit">Submit</button>
            </div>
            {subscribed && (
              <span className="sub-success">Thanks for subscribing!</span>
            )}
          </form>
        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <a href="#home" className="logo">LOGO</a>
          <div className="footer-right">
            <div className="social-icons">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">in</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">f</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">ig</a>
            </div>
            <p>Copyright {new Date().getFullYear()}. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}