import axios from 'axios';
const BASE_URL = 'https://ashwink123backend.onrender.com';

const axios_instance = axios.create({
    baseURL: BASE_URL
});

export default axios_instance