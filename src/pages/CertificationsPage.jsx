import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { api } from '../services/api';

function CertificationsPage() {
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch certifications from backend
    api.getCertifications()
      .then(res => {
        setCertifications(res.data);
        setLoading(false);
      })
      .catch(() => {
        // Demo data if backend not ready
        setCertifications([
          { id: 1, name: 'Web Development Certificate', duration: '3 Months', issuer: 'SBTE' },
          { id: 2, name: 'Graphic Design Certificate', duration: '2 Months', issuer: 'Odyssey Academy' },
          { id: 3, name: 'English Language Certificate', duration: '2 Months', issuer: 'SBTE' },
          { id: 4, name: 'Vocational Training Certificate', duration: '3 Months', issuer: 'Odyssey Academy' },
          { id: 5, name: 'Data Entry Certificate', duration: '1 Month', issuer: 'SBTE' },
          { id: 6, name: 'IELTS Preparation Certificate', duration: '2 Months', issuer: 'British Council' },
        ]);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <Navbar />
      <div className="page-header">
        <h1>Certifications</h1>
        <p>Get recognized by Sindh Board of Technical Education (SBTE)</p>
      </div>

      <section className="certifications-page">
        <div className="cert-banner">
          <img src="/images/certificates/sindh-logo-CjVhmIt_.png" alt="SBTE Logo" />
          <h3>Registered with Sindh Board of Technical Education (SBTE)</h3>
          <p>All our certifications are recognized by SBTE and FBR</p>
        </div>

        <div className="certifications-grid">
          {loading ? (
            <p>Loading certifications...</p>
          ) : (
            certifications.map(cert => (
              <div key={cert.id} className="cert-card">
                <div className="cert-icon">📜</div>
                <h3>{cert.name}</h3>
                <p>Duration: {cert.duration}</p>
                <p>Issued by: {cert.issuer}</p>
                <button className="cert-btn">Download Sample</button>
              </div>
            ))
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default CertificationsPage;