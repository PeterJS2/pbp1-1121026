import React from 'react';
import Link from 'next/link';

interface NavItem {
    label: string;
    href: string;
}

const Navbar: React.FC = () => {
    const navItems: NavItem[] = [
        { label: 'Home', href: '/' },
        { label: 'Menu', href: '/menu' },
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
    ];

    return (
        <nav>
            <div>
                <div>
                    <Link href="/">Restaurant</Link>
                </div>
                
                <ul>
                    {navItems.map((item) => (
                        <li key={item.href}>
                            <Link href={item.href}>
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;