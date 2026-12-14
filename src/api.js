import axios from 'axios';

const api = axios.create({
    baseURL: 'https://student-management-backend-4bqv.onrender.com/api'
});

export default api;