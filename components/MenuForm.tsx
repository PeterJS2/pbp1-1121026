import React, { useState } from 'react';
import { CreateMenuDTO, Size, Label, Kategori } from './types';

interface MenuFormProps {
    onSubmit: (data: CreateMenuDTO) => void;
    isLoading?: boolean;
}

export const MenuForm: React.FC<MenuFormProps> = ({ onSubmit, isLoading = false }) => {
    const [formData, setFormData] = useState<CreateMenuDTO>({
        nama: '',
        deskripsi: '',
        harga: 0,
        size: 'medium',
        label: 'vegan',
        kategori: 'makanan',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'harga' ? Number(value) : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Nama</label>
                <input type="text" name="nama" value={formData.nama} onChange={handleChange} required />
            </div>

            <div>
                <label>Deskripsi</label>
                <textarea name="deskripsi" value={formData.deskripsi} onChange={handleChange} required />
            </div>

            <div>
                <label>Harga</label>
                <input type="number" name="harga" value={formData.harga} onChange={handleChange} required/>
            </div>

            <div>
                <label>Ukuran</label>
                <select name="size" value={formData.size} onChange={handleChange}>
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                </select>
            </div>

            <div>
                <label>Label</label>
                <select name="label" value={formData.label} onChange={handleChange}>
                    <option value="vegan">Vegan</option>
                    <option value="gluten_free">Gluten Free</option>
                    <option value="halal">Halal</option>
                    <option value="low_cal">Low Cal</option>
                </select>
            </div>

            <div>
                <label>Kategori</label>
                <select name="kategori" value={formData.kategori} onChange={handleChange}
                >
                    <option value="makanan">Makanan</option>
                    <option value="minuman">Minuman</option>
                </select>
            </div>

            <button type="submit" disabled={isLoading}>
                {isLoading ? 'Loading...' : 'Submit'}
            </button>
        </form>
    );
};