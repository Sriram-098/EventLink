import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

export const fetchProfiles = () => api.get('/profiles');
export const addProfile = (name) => api.post('/profiles', { name });
export const saveProfileTimezone = (id, timezone) => api.put(`/profiles/${id}`, { timezone });

export const fetchEvents = (profileId) =>
  api.get('/events', { params: profileId ? { profileId } : {} });
export const createEvent = (data) => api.post('/events', data);
export const updateEvent = (id, data) => api.put(`/events/${id}`, data);
export const fetchEventLogs = (id) => api.get(`/events/${id}/logs`);
