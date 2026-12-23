import axios from 'axios';
const BASE_URL = 'http://localhost:3500';

const axios_instance = axios.create({
    baseURL: BASE_URL
});

export default axios_instance