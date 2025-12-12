import axios from 'axios';

const API_BASE = 'http://192.168.29.143:3600/api';

export const categoryList = async() => {
    return axios.get(`${API_BASE}/categories`)
}

export const subCategoryList = async(id) =>{
    return axios.get(`${API_BASE}/subcategories/category/${id}`)
}