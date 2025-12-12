import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const API_BASE = 'http://192.168.29.143:3600/api';

export const audioList = async id => {
  const token = await AsyncStorage.getItem('userToken');
  return axios.get(`${API_BASE}/audios/list/${id}`,{
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
