import api from './api.js';

const unwrap = ({ data }) => data.data;

export const fetchAnalytics = async () => unwrap(await api.get('/placement/analytics'));

export const fetchResource = async (resource, params = {}) => unwrap(await api.get(`/placement/${resource}`, { params }));

export const createResource = async (resource, payload) => unwrap(await api.post(`/placement/${resource}`, payload));

export const updateResource = async (resource, id, payload) => unwrap(await api.put(`/placement/${resource}/${id}`, payload));

export const deleteResource = async (resource, id) => unwrap(await api.delete(`/placement/${resource}/${id}`));

export const fetchPlacementAnalytics = async () => unwrap(await api.get('/placement/analytics/placements'));
export const fetchDepartmentAnalytics = async () => unwrap(await api.get('/placement/analytics/departments'));
export const fetchCompanyAnalytics = async () => unwrap(await api.get('/placement/analytics/companies'));

export const scheduleInterview = async (payload) => unwrap(await api.post('/placement/interviews', payload));
export const updateInterviewResult = async (id, result) => unwrap(await api.patch(`/placement/interviews/${id}`, { result }));
