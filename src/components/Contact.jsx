import { useState } from 'react';

function Contact() {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('✅ Thank you! Your message has been sent successfully! I will get back to you soon.');
    setTimeout(() => setMessage(''), 4000);
    e.target.reset();
  };

  return (
    <div>
      <h2>📧 Contact Me</h2>
      <div className="card">
        <form onSubmit={handleSubmit} className="contact-form">
          <input type="text" placeholder="📝 Your Full Name" required />
          <input type="email" placeholder="📧 Your Email Address" required />
          <textarea placeholder="💬 Your Message..." required rows="5"></textarea>
          <button type="submit" className="btn" style={{ width: '100%' }}>✉️ Send Message</button>
        </form>
        {message && <p style={{ color: '#27ae60', marginTop: '20px', textAlign: 'center', fontWeight: 'bold', fontSize: '16px' }}>{message}</p>}
      </div>
      
      <div className="social-links">
        <h3 style={{ color: 'white', marginBottom: '20px' }}>🌟 Connect With Me 🌟</h3>
        <p>📧 Email: dilkinanayakkara39@gmail.com</p>
        <p>🐙 GitHub: <a href="https://github.com/dilki31" target="_blank">github.com/dilki31</a></p>
        <p>🔗 LinkedIn: <a href="https://linkedin.com/in/dilkinanayakkara" target="_blank">linkedin.com/in/dilkinanayakkara</a></p>
      </div>
    </div>
  );
}

export default Contact;