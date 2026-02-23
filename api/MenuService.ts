import { Menu, CreateMenuDTO, UpdateMenuDTO, ApiResponse } from './types';

class MenuService {
    private baseUrl = '/api/menus';

    async getAllMenus(): Promise<ApiResponse<Menu[]>> {
        const response = await fetch(this.baseUrl);
        return response.json();
    }

    async getMenuById(id: string): Promise<ApiResponse<Menu>> {
        const response = await fetch(`${this.baseUrl}/${id}`);
        return response.json();
    }

    async createMenu(data: CreateMenuDTO): Promise<ApiResponse<Menu>> {
        const response = await fetch(this.baseUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        return response.json();
    }

    async updateMenu(id: string, data: UpdateMenuDTO): Promise<ApiResponse<Menu>> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        return response.json();
    }

    async deleteMenu(id: string): Promise<ApiResponse<null>> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'DELETE',
        });
        return response.json();
    }
}

export default new MenuService();