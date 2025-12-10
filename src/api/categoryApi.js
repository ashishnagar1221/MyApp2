import axios from 'axios';

const API_BASE = 'http://192.168.29.143:3600/api/categories';

export const categoryList = async() => {
    return axios.get(`${API_BASE}`)
}