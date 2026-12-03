import { apiRequest } from '../../../services/apiClient';

export interface RoleDTO {
  id: string;
  name: string;
  description: string;
  permissions: string[];
}

export interface RoleRequest {
  name: string;
  description: string;
  permissions: string[];
}

export interface AdminUserDTO {
  id: string;
  dni: string;
  firstName: string;
  lastName: string;
  email: string;
  active: boolean;
  roleId: string | null;
  roleName: string | null;
}

export interface CreateAdminUserRequest {
  dni: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  roleId: string;
}

export const adminRolesService = {
  async listar(): Promise<RoleDTO[]> {
    return apiRequest<RoleDTO[]>('/api/admin/roles');
  },

  async obtenerPorId(id: string): Promise<RoleDTO> {
    return apiRequest<RoleDTO>(`/api/admin/roles/${encodeURIComponent(id)}`);
  },

  async crear(data: RoleRequest): Promise<RoleDTO> {
    return apiRequest<RoleDTO>('/api/admin/roles', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async actualizar(id: string, data: RoleRequest): Promise<RoleDTO> {
    return apiRequest<RoleDTO>(`/api/admin/roles/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async eliminar(id: string): Promise<void> {
    return apiRequest<void>(`/api/admin/roles/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },

  async listarUsuarios(): Promise<AdminUserDTO[]> {
    return apiRequest<AdminUserDTO[]>('/api/admin/usuarios');
  },

  async crearUsuario(data: CreateAdminUserRequest): Promise<AdminUserDTO> {
    return apiRequest<AdminUserDTO>('/api/admin/usuarios', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async asignarRolUsuario(userId: string, roleId: string): Promise<{ userId: string; email: string; roleId: string; roleName: string }> {
    return apiRequest(`/api/admin/usuarios/${encodeURIComponent(userId)}/rol`, {
      method: 'PATCH',
      body: JSON.stringify({ roleId }),
    });
  },
};
