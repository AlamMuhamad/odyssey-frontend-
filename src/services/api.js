import axios from 'axios';

const API = 'http://localhost:8080/api';

export const api = {

  // ================= COURSES =================
  getCourses: () => axios.get(`${API}/courses`),
  getPopularCourses: () => axios.get(`${API}/courses/popular`),
  getCourseById: (id) => axios.get(`${API}/courses/${id}`),
  createCourse: (data) => axios.post(`${API}/admin/courses`, data),
  updateCourse: (id, data) => axios.put(`${API}/admin/courses/${id}`, data),
  deleteCourse: (id) => axios.delete(`${API}/admin/courses/${id}`),

  // ================= TRAINERS =================
  getTrainers: () => axios.get(`${API}/trainers`),
  createTrainer: (data) => axios.post(`${API}/admin/trainers`, data),
  deleteTrainer: (id) => axios.delete(`${API}/admin/trainers/${id}`),

  // ================= CERTIFICATIONS =================
  getCertifications: () => axios.get(`${API}/certifications`),
  getCertificationById: (id) => axios.get(`${API}/certifications/${id}`),
  createCertification: (data) => axios.post(`${API}/admin/certifications`, data),
  updateCertification: (id, data) =>
    axios.put(`${API}/admin/certifications/${id}`, data),
  deleteCertification: (id) =>
    axios.delete(`${API}/admin/certifications/${id}`),

  // ================= JOB APPLICATIONS =================
  getJobApplications: () => axios.get(`${API}/admin/applications`),
  updateApplicationStatus: (id, status) =>
    axios.put(`${API}/admin/applications/${id}`, { status }),

  // ================= CONTACT MESSAGES =================
  getContactMessages: () => axios.get(`${API}/admin/messages`),
  markMessageAsRead: (id) =>
    axios.put(`${API}/admin/messages/${id}/read`),

  // ================= OTHER =================
  getAbout: () => axios.get(`${API}/about`),
  getStats: () => axios.get(`${API}/stats`),
  getServices: () => axios.get(`${API}/services`),
  getGallery: () => axios.get(`${API}/gallery`),

  sendContact: (data) => axios.post(`${API}/contact`, data),
  sendJobApplication: (data) =>
    axios.post(`${API}/career/apply`, data),

  // ================= AUTH =================
  login: (data) => axios.post(`${API}/auth/login`, data),
  register: (data) => axios.post(`${API}/auth/register`, data),
};