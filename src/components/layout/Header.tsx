import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const pages = [
    { path: '/', name: 'Accueil' },
    { path: '/projects', name: 'Projets' },
    { path: '/blog', name: 'Blog' },
    { path: '/about', name: 'À propos' },
];

export function Header() {
    const [open, setOpen] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    return (
        <header className="fixed top-0 inset-x-0 z-50 bg-[#faf9f6]/95 dark:bg-[#10100f]/95 backdrop-blur-md"
            onKeyDown={event => {
                if (event.key === 'Escape') setOpen(false);
            }}>
            <div className="frame flex items-center justify-between h-19 md:h-24">
                <Link to="/" onClick={() => setOpen(false)}>
                    <img src="/logo-fox-light.png" alt="Fox, accueil" className="w-21 md:w-25 invert dark:invert-0" />
                </Link>
                <button className="md:hidden order-last ml-4 p-2 -mr-2" aria-label="Menu" aria-expanded={open}
                    aria-controls="navigation" onClick={() => setOpen(!open)}>
                    {open ? <X /> : <Menu />}
                </button>
                <nav id="navigation" className={`site-nav ${open ? 'flex' : 'hidden'} md:flex`}>
                    {pages.map(page => (
                        <NavLink key={page.path} to={page.path} onClick={() => setOpen(false)}
                            className={({ isActive }) => isActive || (page.path === '/blog' && pathname.startsWith('/article/')) ? 'current' : ''}>
                            {page.name}
                        </NavLink>
                    ))}
                </nav>
                <Link to="/contact" onClick={() => setOpen(false)}
                    className="ml-auto md:ml-0 inline-flex items-center gap-3 border rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">
                    M’écrire <ArrowUpRight size={17} />
                </Link>
            </div>
        </header>
    );
}
