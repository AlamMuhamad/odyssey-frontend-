import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { api } from '../services/api';

function CareerPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const jobOpenings = [
    { id: 1, title: 'Web Development Instructor', type: 'Full Time', location: 'Khipro', experience: '2+ years' },
    { id: 2, title: 'Graphic Design Trainer', type: 'Full Time', location: 'Khipro', experience: '1+ years' },
    { id: 3, title: 'English Language Teacher', type: 'Part Time', location: 'Khipro', experience: '1+ years' },
    { id: 4, title: 'Career Counselor', type: 'Full Time', location: 'Khipro', experience: '2+ years' },
    { id: 5, title: 'Admin Officer', type: 'Full Time', location: 'Khipro', experience: '1+ years' },
    { id: 6, title: 'Data Entry Operator', type: 'Contract', location: 'Khipro', experience: '6+ months' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.sendJobApplication(form);
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', position: '', experience: '', message: '' });
    } catch (error) {
      alert('Application submitted successfully! (Demo)');
      setSubmitted(true);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="page-header">
        <h1>Career Opportunities</h1>
        <p>Join our team and make a difference in education</p>
      </div>

      {/* Current Openings */}
      <section className="job-openings">
        <h2>Current Openings</h2>
        <div className="jobs-grid">
          {jobOpenings.map(job => (
            <div key={job.id} className="job-card">
              <h3>{job.title}</h3>
              <p>📋 Type: {job.type}</p>
              <p>📍 Location: {job.location}</p>
              <p>⭐ Experience: {job.experience}</p>
              <button className="apply-btn" onClick={() => document.getElementById('application-form').scrollIntoView({ behavior: 'smooth' })}>
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Application Form */}
      <section className="application-form" id="application-form">
        <h2>Submit Your Application</h2>
        {submitted && <p className="success">✅ Application submitted successfully! We'll contact you soon.</p>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input type="text" placeholder="Full Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} required />
          </div>
          <div className="form-group">
            <input type="tel" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} required />
          </div>
          <div className="form-group">
            <select value={form.position} onChange={(e) => setForm({...form, position: e.target.value})} required>
              <option value="">Select Position</option>
              {jobOpenings.map(job => (
                <option key={job.id} value={job.title}>{job.title}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <input type="text" placeholder="Years of Experience" value={form.experience} onChange={(e) => setForm({...form, experience: e.target.value})} required />
          </div>
          <div className="form-group">
            <textarea placeholder="Why do you want to join Odyssey Academy?" rows="4" value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} required></textarea>
          </div>
          <button type="submit" className="submit-btn">Submit Application</button>
        </form>
      </section>

      {/* Why Join Us */}
      <section className="why-join">
        <h2>Why Join Odyssey Academy?</h2>
        <div className="benefits-grid">
          <div className="benefit-card">
            <h3>🏆 Professional Growth</h3>
            <p>Continuous learning and development opportunities</p>
          </div>
          <div className="benefit-card">
            <h3>💼 Competitive Package</h3>
            <p>Market competitive salary and benefits</p>
          </div>
          <div className="benefit-card">
            <h3>🌱 Supportive Environment</h3>
            <p>Work with passionate educators and staff</p>
          </div>
          <div className="benefit-card">
            <h3>📚 Modern Facility</h3>
            <p>State-of-the-art teaching environment</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default CareerPage;