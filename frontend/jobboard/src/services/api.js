import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const register = (payload) =>
  axios.post(`${API_URL}/api/auth/register`, payload);
export const login = (payload) =>
  axios.post(`${API_URL}/api/auth/login`, payload);
export const getProfile = () =>
  axios.get(`${API_URL}/api/auth/profile`, { headers: getAuthHeader() });

export const fetchJobs = (params) =>
  axios.get(`${API_URL}/api/jobs`, { params });
export const fetchFeatured = () => axios.get(`${API_URL}/api/jobs/featured`);
export const fetchJob = (id) => axios.get(`${API_URL}/api/jobs/${id}`);
export const createJob = (payload) =>
  axios.post(`${API_URL}/api/jobs`, payload, {
    headers: { ...getAuthHeader(), "Content-Type": "application/json" },
  });

export const applyToJob = (jobId, formData) =>
  axios.post(`${API_URL}/api/applications/jobs/${jobId}/apply`, formData, {
    headers: { ...getAuthHeader(), "Content-Type": "multipart/form-data" },
  });
export const getCandidateApps = () =>
  axios.get(`${API_URL}/api/applications/candidate`, {
    headers: getAuthHeader(),
  });
export const getEmployerApps = () =>
  axios.get(`${API_URL}/api/applications/employer`, {
    headers: getAuthHeader(),
  });

export default {
  register,
  login,
  getProfile,
  fetchJobs,
  fetchJob,
  createJob,
  applyToJob,
};
