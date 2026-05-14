import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { api } from '../services/api';

function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    api.getCourses().then(res => setCourses(res.data));
    api.getCourseCategories?.().then(res => setCategories(res.data));
  }, []);

  const filteredCourses = selectedCategory 
    ? courses.filter(c => c.category?.id === selectedCategory)
    : courses;

  const categoryNames = {
    1: 'Computer Courses',
    2: 'Vocational Courses', 
    3: 'English Language Course',
    4: 'Coaching Classes'
  };

  return (
    <div>
      <Navbar />
      <div className="page-header">
        <h1>Our Courses</h1>
        <p>Comprehensive and market oriented programs</p>
      </div>

      <div className="category-filters">
        <button onClick={() => setSelectedCategory(null)}>All</button>
        {[1,2,3,4].map(cat => (
          <button key={cat} onClick={() => setSelectedCategory(cat)}>
            {categoryNames[cat]}
          </button>
        ))}
      </div>

      <section className="courses-page">
        <div className="courses-grid">
          {filteredCourses.map(course => (
            <div key={course.id} className="course-card">
              <img src={`/images/courses/c${course.id}.jpg`} alt={course.title} onError={(e) => e.target.style.display = 'none'} />
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <p>📅 {course.durationText}</p>
              <p>💰 Rs. {course.fee}</p>
              <button>ENROLL NOW</button>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default CoursesPage;