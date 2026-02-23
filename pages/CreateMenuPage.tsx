import React, { useState } from 'react';
import { CreateMenuDTO, Size, Label, Kategori } from './types';

export default function CreateMenuPage() {
    const [formData, setFormData] = useState<CreateMenuDTO>({
        nama: '',
        deskripsi: '',
        harga: 0,
        size: 'medium',
        label: 'vegan',
        kategori: 'makanan',
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            [name]: name === 'harga' ? Number(value) : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await fetch('/api/menu', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!response.ok) throw new Error('gagal untuk membuat menu');
            
            setFormData({
                nama: '',
                deskripsi: '',
                harga: 0,
                size: 'medium',
                label: 'vegan',
                kategori: 'makanan',
            });
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
            <h1>Create Menu</h1>
            {error && <p>{error}</p>}
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" name="nama" placeholder="Nama" value={formData.nama} onChange={handleChange} required className="w-full border p-2" />
                <textarea name="deskripsi" placeholder="Deskripsi" value={formData.deskripsi} onChange={handleChange} required className="w-full border p-2" />
                <input type="number" name="harga" placeholder="Harga" value={formData.harga} onChange={handleChange} required className="w-full border p-2" />
                
                <select name="size" value={formData.size} onChange={handleChange}>
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                </select>
                
                <select name="label" value={formData.label} onChange={handleChange}>
                    <option value="vegan">Vegan</option>
                    <option value="gluten_free">Gluten Free</option>
                    <option value="halal">Halal</option>
                    <option value="low_cal">Low Cal</option>
                </select>
                
                <select name="kategori" value={formData.kategori} onChange={handleChange}>
                    <option value="makanan">Makanan</option>
                    <option value="minuman">Minuman</option>
                </select>
                
                <button type="submit" disabled={loading}>
                    {loading ? 'membuat....' : 'Bikin Menu'}
                </button>
            </form>
        </div>
    );
}