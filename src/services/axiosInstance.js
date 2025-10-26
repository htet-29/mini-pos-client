import axios from 'axios'

const apiClient = axios.create({
  baseURL: '/api',
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Optional: Add a request interceptor (for tokens)
// apiClient.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token");
//     if (token) config.headers.Authorization = `Bearer ${token}`;
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// Optional: Add a response interceptor (for gloabl error handling)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error?.response?.data?.errors[0].message)
  },
)

export default apiClient
