import axiosClient from './axiosClient'

export const getAllProducts = () => axiosClient.get('/products/all')
export const getProductById = (id) => axiosClient.get(`/products/${id}`)
export const getCategoryProducts = (id) => axiosClient.get(`/categories/${id}`)
export const getCategoryById = (id) => axiosClient.get(`/categories/${id}`)
