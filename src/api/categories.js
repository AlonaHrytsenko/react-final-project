import axiosClient from './axiosClient'

export const getAllCategories = () => axiosClient.get('/categories/all')
export const getCategoryProducts = (id) => axiosClient.get(`/categories/${id}`)
