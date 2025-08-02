import axios from 'axios';
import { Website, Page, Component } from '../types';

const API_BASE = process.env.NODE_ENV === 'production' 
  ? '/api' 
  : 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const websiteAPI = {
  getAll: () => api.get<Website[]>('/websites'),
  getById: (id: string) => api.get<Website>(`/websites/${id}`),
  create: (data: Partial<Website>) => api.post<Website>('/websites', data),
  update: (id: string, data: Partial<Website>) => api.put<Website>(`/websites/${id}`, data),
  delete: (id: string) => api.delete(`/websites/${id}`),
};

export const pageAPI = {
  create: (data: Partial<Page>) => api.post<Page>('/pages', data),
  update: (id: string, data: Partial<Page>) => api.put<Page>(`/pages/${id}`, data),
};

export const componentAPI = {
  create: (data: Partial<Component>) => api.post<Component>('/components', data),
  update: (id: string, data: Partial<Component>) => api.put<Component>(`/components/${id}`, data),
  delete: (id: string) => api.delete(`/components/${id}`),
  reorder: (components: { id: string; position: number }[]) => 
    api.post('/components/reorder', { components }),
};

export const assetAPI = {
  upload: (file: File, alt?: string) => {
    const formData = new FormData();
    formData.append('file', file);
    if (alt) formData.append('alt', alt);
    return api.post('/assets/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export const exportAPI = {
  getPageCode: (pageId: string) => api.get(`/export/page/${pageId}`),
};