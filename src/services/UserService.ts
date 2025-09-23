import api from './api';

import type { UserFormProps } from '../types/UserFormProps';

export const userService = {
  create: async (params: UserFormProps) => {
    const { name, email } = params;
    return api.post('/users', {
      name,
      email
    });
  },

  getAll: async () => {
    return api.get('/users');
  },

  delete: async (id: string) => {
    return api.delete(`/users/${id}`);
  }
}