import api from './api.js';

export const syncDataset = async () => {
  const { data } = await api.post('/sync');
  return data;
};
