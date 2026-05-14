import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { api } from '../services/api';

function HomePage() {
  const [popularCourses, setPopularCourses] = useState([]);
  const [stats, setStats] = useState(null);
  const [about, setAbout] = useState(null);
  const [currentHero, setCurrentHero] = useState(0);
  const heroImages = ['/images/hero/h1.jpg', '/images/hero/h3.avif'];

  useEffect(() => {
    api.getPopularCourses().then(res => setPopularCourses(res.data));
    api.getStats().then(res => setStats(res.data));
    api.getAbout().then(res => setAbout(res.data));

    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    { title: '🎓 Scholarships', desc: 'We offer scholarships across various courses to support needy and deserving students.' },
    { title: '💼 Internships', desc: 'Internship opportunities available for outstanding students.' },
    { title: '📋 Job Placement', desc: 'Students completing internship are placed in jobs.' },
    { title: '🚀 Business Support', desc: 'We support students in starting their own business.' }
  ];

  return (
    <div>
      <Navbar />
      
      {/* Hero Slider */}
      <div className="hero-slider">
        <img src={heroImages[currentHero]} alt="Hero" className="hero-image" />
        <div className="hero-text">
          <h1>ODYSSEY ACADEMY</h1>
          <p>Institute of Technical & Vocational Education</p>
          <p>Khipro, Sindh</p>
        </div>
      </div>

      {/* Features */}
      <section className="features">
        <h2>Our Key Features</h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card">
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      {stats && (
        <section className="stats">
          <div className="stats-grid">
            <div><h3>{stats.admissionsCount}+</h3><p>Admissions</p></div>
            <div><h3>{stats.scholarshipsCount}+</h3><p>Scholarships</p></div>
            <div><h3>{stats.internshipsCount}+</h3><p>Internships</p></div>
            <div><h3>{stats.placementsCount}+</h3><p>Placements</p></div>
          </div>
        </section>
      )}

      {/* Popular Courses */}
      <section className="popular-courses">
        <h2>Our Popular Courses</h2>
        <div className="courses-grid">
          {popularCourses.map(course => (
            <div key={course.id} className="course-card">
              <img src={`/images/courses/c${course.id}.jpg`} alt={course.title} onError={(e) => e.target.style.display = 'none'} />
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <p>📅 {course.durationText}</p>
              <p>💰 Rs. {course.fee}</p>
              <button>READ MORE</button>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      {about && (
        <section className="about-section">
          <h2>About Odyssey Academy</h2>
          <div className="about-content">
            <div className="about-text">
              <p>{about.description}</p>
              <p><strong>CEO:</strong> {about.ceoName}</p>
              <p><strong>Founder:</strong> {about.founderName}</p>
              <p><strong>Established:</strong> {about.establishedDate}</p>
            </div>
            <div className="about-images">
              <img src="/images/founder/ceo.jpg" alt="CEO" />
              <img src="/images/founder/cto.png" alt="Founder" />
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}

export default HomePage;