import api from './axios';
import { LoginResponse } from '../types/museum';

export const login = async (username: string, password: string) => {
  const response = await api.post<LoginResponse>('/api/login_check', {
    username,
    password,
  });
  return response.data;
};