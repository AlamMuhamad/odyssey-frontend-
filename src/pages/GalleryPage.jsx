import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { api } from '../services/api';

function GalleryPage() {
  const [gallery, setGallery] = useState([]);

  useEffect(() => {
    api.getGallery().then(res => setGallery(res.data));
  }, []);

  const galleryImages = [
    '/images/gallery/g1.jpg', '/images/gallery/g2.jpg', '/images/gallery/g3.jpg',
    '/images/gallery/g4.jpg', '/images/gallery/g5.jpg', '/images/gallery/g6.jpg',
    '/images/gallery/g7.jpg', '/images/gallery/g8.jpg', '/images/gallery/g9.jpg'
  ];

  return (
    <div>
      <Navbar />
      <div className="page-header">
        <h1>Our Gallery</h1>
        <p>Explore our educational facilities and learning environments</p>
      </div>

      <section className="gallery-page">
        <div className="gallery-grid">
          {galleryImages.map((img, i) => (
            <div key={i} className="gallery-item">
              <img src={img} alt={`Gallery ${i+1}`} />
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default GalleryPage;