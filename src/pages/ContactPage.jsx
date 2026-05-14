import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { api } from '../services/api';

function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.sendContact(form);
    setSubmitted(true);
    setForm({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <div>
      <Navbar />
      <div className="page-header">
        <h1>Get In Touch</h1>
        <p>Have questions? We'd love to hear from you.</p>
      </div>

      <section className="contact-page">
        <div className="contact-container">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>📧 askodysseyacademy@gmail.com</p>
            <p>📞 (+92) 349-2425428</p>
            <p>📍 Yaseen Khan Street, Near Kanji Kapra Market, Khipro</p>
            <h4>Office Hours</h4>
            <p>Morning: 9:00 AM - 1:00 PM</p>
            <p>Evening: 3:00 PM - 7:00 PM</p>
            <p>Monday - Saturday</p>
          </div>

          <div className="contact-form">
            <h3>Send us a Message</h3>
            {submitted && <p className="success">✅ Message sent successfully!</p>}
            <form onSubmit={handleSubmit}>
              <input type="text" placeholder="Your Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required />
              <input type="tel" placeholder="Your Phone Number" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} required />
              <input type="email" placeholder="Your Email Address" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} required />
              <textarea placeholder="Your Message" rows="5" value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} required></textarea>
              <button type="submit">SEND MESSAGE</button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default ContactPage;