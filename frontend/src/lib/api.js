import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:4000'
});

export async function getRecipes(page = 1, limit = 15) {
  const { data } = await api.get('/api/recipes', { params: { page, limit } });
  return data;
}

export async function searchRecipes(params) {
  const { data } = await api.get('/api/recipes/search', { params });
  return data;
}

export default api;
