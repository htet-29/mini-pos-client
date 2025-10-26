import apiClient from './axiosInstance'

const getProducts = () => apiClient.get('/products')
const createProduct = (data) => apiClient.post('/products', data)
const deleteProduct = (id) => apiClient.delete(`/products/${id}`)

export default {
  getProducts,
  createProduct,
  deleteProduct,
}
