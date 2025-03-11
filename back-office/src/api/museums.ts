import api from './axios';
import { Museum } from '../types/museum';

export const getMuseums = async () => {
  const response = await api.get<Museum[]>('/api/museums');
  return response.data;
};

export const getMuseum = async (name: string) => {
  const response = await api.get<Museum>(`/api/museums/${name}`);
  return response.data;
};

export const getMural = async (name: string) => {
  const response = await api.get<string[]>(`/api/mural/${name}`);
  return response.data;
};

export const createMuseum = async (museum: Museum) => {
  const response = await api.post<Museum>('/api/museums', museum);
  return response.data;
};

export const updateMuseum = async (name: string, museum: Museum) => {
  const response = await api.patch<Museum>(`/api/museums/${name}`, museum);
  return response.data;
};

export const deleteMuseum = async (name: string) => {
  await api.delete(`/api/museums/${name}`);
};

export const deleteDraw = async (name: string, coordinates: { x: number, y: number }) => {
  try {
    await api.delete(`/api/mural/${name}/drawing/delete`, {
      data: {
        x: coordinates.x,
        y: coordinates.y
      }
    });
  } catch (error) {
    console.error('Error deleting draw:', error);
    throw error; // Re-throw to handle in the component
  }
};