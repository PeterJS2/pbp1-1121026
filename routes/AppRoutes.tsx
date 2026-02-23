import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import HomePage from '../app.tsx';
import MenuPage from '../pages/ListMenuPage';


export const AppRoutes: React.FC = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/menus" element={<MenuPage />} />
            </Routes>
        </Router>
    );
};

export default AppRoutes;