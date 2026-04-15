import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:9393/api',
});

export default api;
