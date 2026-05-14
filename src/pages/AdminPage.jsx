import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

function AdminPage() {
  const { user, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('courses');
  const [loading, setLoading] = useState(false);
  
  // Data states
  const [courses, setCourses] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [applications, setApplications] = useState([]);
  const [messages, setMessages] = useState([]);
  
  // Form states
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    title: '', description: '', durationMonths: '', fee: '', categoryId: 1, isPopular: false
  });

  // Categories
  const categories = [
    { id: 1, name: 'Computer Courses' },
    { id: 2, name: 'Vocational Courses' },
    { id: 3, name: 'English Language Course' },
    { id: 4, name: 'Coaching Classes' }
  ];

  // Fetch data
  useEffect(() => {
    if (isAdmin) {
      fetchCourses();
      fetchTrainers();
      fetchApplications();
      fetchMessages();
    }
  }, [isAdmin]);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const res = await api.getCourses();
      setCourses(res.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
    setLoading(false);
  };

  const fetchTrainers = async () => {
    try {
      const res = await api.getTrainers();
      setTrainers(res.data);
    } catch (error) {
      console.error('Error fetching trainers:', error);
    }
  };

  const fetchApplications = async () => {
    try {
      const res = await api.getJobApplications();
      setApplications(res.data);
    } catch (error) {
      setApplications([
        { id: 1, name: 'Ali Khan', email: 'ali@email.com', position: 'Web Instructor', status: 'Pending' },
        { id: 2, name: 'Sara Ahmed', email: 'sara@email.com', position: 'English Teacher', status: 'Reviewed' },
      ]);
    }
  };

  const fetchMessages = async () => {
    try {
      const res = await api.getContactMessages();
      setMessages(res.data);
    } catch (error) {
      setMessages([
        { id: 1, name: 'Ahmed Raza', email: 'ahmed@email.com', message: 'Course inquiry', isRead: false },
      ]);
    }
  };

  // Course CRUD
  const handleAddCourse = () => {
    setEditingItem(null);
    setFormData({ title: '', description: '', durationMonths: '', fee: '', categoryId: 1, isPopular: false });
    setShowModal(true);
  };

  const handleEditCourse = (course) => {
    setEditingItem(course);
    setFormData({
      title: course.title,
      description: course.description,
      durationMonths: course.durationMonths,
      fee: course.fee,
      categoryId: course.category?.id || 1,
      isPopular: course.isPopular
    });
    setShowModal(true);
  };

  const handleDeleteCourse = async (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await api.deleteCourse(id);
        fetchCourses();
        alert('Course deleted successfully!');
      } catch (error) {
        alert('Error deleting course');
      }
    }
  };

  const handleSubmitCourse = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await api.updateCourse(editingItem.id, formData);
        alert('Course updated successfully!');
      } else {
        await api.createCourse(formData);
        alert('Course added successfully!');
      }
      setShowModal(false);
      fetchCourses();
    } catch (error) {
      alert('Error saving course');
    }
  };

  // Trainer CRUD
  const handleAddTrainer = () => {
    const name = prompt('Enter trainer name:');
    if (name) {
      const qualification = prompt('Enter qualification:');
      api.createTrainer({ name, qualification })
        .then(() => {
          fetchTrainers();
          alert('Trainer added!');
        })
        .catch(() => alert('Error adding trainer'));
    }
  };

  const handleDeleteTrainer = async (id) => {
    if (window.confirm('Delete this trainer?')) {
      try {
        await api.deleteTrainer(id);
        fetchTrainers();
        alert('Trainer deleted!');
      } catch (error) {
        alert('Error deleting trainer');
      }
    }
  };

  // Application status update
  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await api.updateApplicationStatus(id, newStatus);
      fetchApplications();
      alert(`Status updated to ${newStatus}`);
    } catch (error) {
      alert('Error updating status');
    }
  };

  // Message mark as read
  const handleMarkAsRead = async (id) => {
    try {
      await api.markMessageAsRead(id);
      fetchMessages();
      alert('Message marked as read');
    } catch (error) {
      alert('Error updating message');
    }
  };

  if (!isAdmin) {
    return (
      <div>
        <Navbar />
        <div className="admin-access-denied">
          <h2>🔒 Access Denied</h2>
          <p>You don't have permission to access this page.</p>
          <p>Please login as Admin.</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="admin-page">
        <div className="admin-header">
          <h1>📊 Admin Dashboard</h1>
          <p>Welcome back, {user?.username}!</p>
        </div>

        <div className="admin-tabs">
          <button className={activeTab === 'courses' ? 'active' : ''} onClick={() => setActiveTab('courses')}>
            📚 Courses ({courses.length})
          </button>
          <button className={activeTab === 'trainers' ? 'active' : ''} onClick={() => setActiveTab('trainers')}>
            👨‍🏫 Trainers ({trainers.length})
          </button>
          <button className={activeTab === 'applications' ? 'active' : ''} onClick={() => setActiveTab('applications')}>
            📝 Job Apps ({applications.length})
          </button>
          <button className={activeTab === 'messages' ? 'active' : ''} onClick={() => setActiveTab('messages')}>
            💬 Messages ({messages.length})
          </button>
        </div>

        <div className="admin-content">
          {/* COURSES TAB */}
          {activeTab === 'courses' && (
            <div className="admin-section">
              <div className="section-header">
                <h2>Course Management</h2>
                <button className="add-btn" onClick={handleAddCourse}>+ Add New Course</button>
              </div>
              {loading ? (
                <p>Loading...</p>
              ) : (
                <div className="data-table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Duration</th>
                        <th>Fee (Rs.)</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courses.map(course => (
                        <tr key={course.id}>
                          <td>{course.id}</td>
                          <td>{course.title}</td>
                          <td>{course.category?.name}</td>
                          <td>{course.durationMonths} months</td>
                          <td>{course.fee?.toLocaleString()}</td>
                          <td className="action-buttons">
                            <button className="edit-btn" onClick={() => handleEditCourse(course)}>✏️ Edit</button>
                            <button className="delete-btn" onClick={() => handleDeleteCourse(course.id)}>🗑️ Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TRAINERS TAB */}
          {activeTab === 'trainers' && (
            <div className="admin-section">
              <div className="section-header">
                <h2>Trainer Management</h2>
                <button className="add-btn" onClick={handleAddTrainer}>+ Add New Trainer</button>
              </div>
              <div className="data-table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Qualification</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trainers.map(trainer => (
                      <tr key={trainer.id}>
                        <td>{trainer.id}</td>
                        <td>{trainer.name}</td>
                        <td>{trainer.qualification}</td>
                        <td className="action-buttons">
                          <button className="delete-btn" onClick={() => handleDeleteTrainer(trainer.id)}>🗑️ Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* APPLICATIONS TAB */}
          {activeTab === 'applications' && (
            <div className="admin-section">
              <h2>Job Applications</h2>
              <div className="data-table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Position</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applications.map(app => (
                      <tr key={app.id}>
                        <td>{app.id}</td>
                        <td>{app.name}</td>
                        <td>{app.email}</td>
                        <td>{app.position}</td>
                        <td><span className={`status-${app.status?.toLowerCase()}`}>{app.status || 'Pending'}</span></td>
                        <td>
                          <select onChange={(e) => handleUpdateStatus(app.id, e.target.value)} defaultValue={app.status || 'Pending'}>
                            <option value="Pending">Pending</option>
                            <option value="Reviewed">Reviewed</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="Rejected">Rejected</option>
                            <option value="Hired">Hired</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MESSAGES TAB */}
          {activeTab === 'messages' && (
            <div className="admin-section">
              <h2>Contact Messages</h2>
              <div className="data-table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Message</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {messages.map(msg => (
                      <tr key={msg.id}>
                        <td>{msg.id}</td>
                        <td>{msg.name}</td>
                        <td>{msg.email}</td>
                        <td>{msg.message?.substring(0, 50)}...</td>
                        <td>{msg.isRead ? '✅ Read' : '📩 Unread'}</td>
                        <td>
                          {!msg.isRead && (
                            <button className="read-btn" onClick={() => handleMarkAsRead(msg.id)}>Mark Read</button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal for Course Form */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editingItem ? 'Edit Course' : 'Add New Course'}</h2>
            <form onSubmit={handleSubmitCourse}>
              <input type="text" placeholder="Course Title" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
              <textarea placeholder="Description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
              <input type="number" placeholder="Duration (months)" value={formData.durationMonths} onChange={(e) => setFormData({...formData, durationMonths: e.target.value})} required />
              <input type="number" placeholder="Fee (Rs.)" value={formData.fee} onChange={(e) => setFormData({...formData, fee: e.target.value})} required />
              <select value={formData.categoryId} onChange={(e) => setFormData({...formData, categoryId: parseInt(e.target.value)})}>
                {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
              </select>
              <label>
                <input type="checkbox" checked={formData.isPopular} onChange={(e) => setFormData({...formData, isPopular: e.target.checked})} />
                Popular Course
              </label>
              <div className="modal-buttons">
                <button type="submit">{editingItem ? 'Update' : 'Create'}</button>
                <button type="button" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}

export default AdminPage;