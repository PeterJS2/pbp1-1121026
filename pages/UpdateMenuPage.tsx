import React, { useState, useEffect } from 'react';
import { Menu, UpdateMenuDTO, ApiResponse } from './types';

interface UpdateMenuPageProps {
    menuId: string;
    onSuccess?: () => void;
}

export const UpdateMenuPage: React.FC<UpdateMenuPageProps> = ({ menuId, onSuccess }) => {
    const [menu, setMenu] = useState<Menu | null>(null);
    const [formData, setFormData] = useState<UpdateMenuDTO>({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchMenu();
    }, [menuId]);

    const fetchMenu = async () => {
        try {
            setLoading(true);
            const response = await fetch(`/api/menu/${menuId}`);
            const data: ApiResponse<Menu> = await response.json();
            setMenu(data.data);
            setFormData(data.data);
        } catch (err) {
            setError('gagal mengambil data menu');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (field: keyof UpdateMenuDTO, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setLoading(true);
            const response = await fetch(`/api/menu/${menuId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data: ApiResponse<Menu> = await response.json();
            onSuccess?.();
        } catch (err) {
            setError('gagal update menu');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Nama" value={formData.nama || ''} onChange={(e) => handleChange('nama', e.target.value)} />
            <textarea placeholder="Deskripsi" value={formData.deskripsi || ''} onChange={(e) => handleChange('deskripsi', e.target.value)} />
            <input type="number" placeholder="Harga" value={formData.harga || ''} onChange={(e) => handleChange('harga', Number(e.target.value))} />
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <button type="submit" disabled={loading}>Update</button>
        </form>
    );
};

export default UpdateMenuPage;