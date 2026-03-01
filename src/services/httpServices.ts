import axios, { type AxiosInstance } from 'axios';

const HTTP_DEFAULTS: AxiosInstance = axios.create({
    baseURL: import.meta.env.APP_API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

const http = {
    instance: HTTP_DEFAULTS,
    get: HTTP_DEFAULTS.get,
    post: HTTP_DEFAULTS.post,
    put: HTTP_DEFAULTS.put,
    delete: HTTP_DEFAULTS.delete,
}

export default http;

