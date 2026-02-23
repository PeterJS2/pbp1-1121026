import React, { useState, useEffect } from 'react';
import { Menu, ApiResponse } from './types';

const ListMenuPage: React.FC = () => {
    const [menus, setMenus] = useState<Menu[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchMenus();
    }, []);

    const fetchMenus = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/menus');
            const data: ApiResponse<Menu[]> = await response.json();
            
            if (response.ok) {
                setMenus(data.data);
            } else {
                setError(data.message || 'gagal mengambil data menu');
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'terjadi kesalahan saat mengambil data menu');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="list-menu-page">
            <h1>Menu List</h1>
            <div className="menu-grid">
                {menus.map((menu) => (
                    <div key={menu.id} className="menu-card">
                        <h2>{menu.nama}</h2>
                        <p>{menu.deskripsi}</p>
                        <p className="harga">Rp {menu.harga.toLocaleString('id-ID')}</p>
                        <span className="size">{menu.size}</span>
                        <span className="label">{menu.label}</span>
                        <span className="kategori">{menu.kategori}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ListMenuPage;