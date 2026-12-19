import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Github, Linkedin, Menu, Moon, Sun, X } from 'lucide-react';

const pages = [
    { path: '/', name: 'Accueil' },
    { path: '/projects', name: 'Projets' },
    { path: '/blog', name: 'Blog' },
    { path: '/about', name: 'À propos' },
];

function SocialLinks() {
    return (
        <div className="flex items-center">
            <a className="p-2.5 hover:text-orange-600" href="https://github.com/Tiger-Foxx" aria-label="GitHub">
                <Github size={19} />
            </a>
            <a className="p-2.5 hover:text-orange-600" href="https://www.linkedin.com/in/arthur-pascal-montgomery-donfack-48b4a2311/" aria-label="LinkedIn">
                <Linkedin size={19} />
            </a>
        </div>
    );
}

export function Header() {
    const [scrolled, setScrolled] = useState(() => window.scrollY > 24);
    useEffect(() => {
        const update = () => setScrolled(window.scrollY > 24);
        window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
    }, []);

    const [open, setOpen] = useState(false);
    const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
    const { pathname } = useLocation();

    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    function toggleTheme() {
        const next = !dark;
        document.documentElement.classList.toggle('dark', next);
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#10100f' : '#faf9f6');
        setDark(next);
        try {
            localStorage.setItem('fox-theme', next ? 'dark' : 'light');
        } catch { /* Keep the current theme when storage is disabled. */ }
    }

    return (
        <header className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${open || scrolled ? 'paper' : 'bg-transparent'}`}
            onKeyDown={event => {
                if (event.key === 'Escape') setOpen(false);
            }}>
            <div className="frame flex items-center justify-between h-19 md:h-24">
                <Link to="/" onClick={() => setOpen(false)}>
                    <img src="/logo-fox-light.png" alt="Fox, accueil" className="w-18 sm:w-21 lg:w-25 invert dark:invert-0" />
                </Link>
                <button className="md:hidden order-last ml-1 p-2 -mr-2" aria-label="Menu" aria-expanded={open}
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
                    <div className="md:hidden"><SocialLinks /></div>
                </nav>
                <div className="ml-auto md:ml-0 flex items-center">
                    <div className="hidden md:block"><SocialLinks /></div>
                    <button type="button" aria-label="Mode sombre" aria-pressed={dark} onClick={toggleTheme}
                        title={dark ? 'Passer au thème clair' : 'Passer au thème sombre'}
                        className="mr-1 lg:mr-3 cursor-pointer rounded-full p-3 hover:bg-current/10">
                        {dark ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <Link to="/contact" onClick={() => setOpen(false)}
                        className="inline-flex items-center gap-2 sm:gap-3 border rounded-full px-3 lg:px-5 py-2.5 text-sm font-semibold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">
                        M’écrire <ArrowUpRight size={17} />
                    </Link>
                </div>
            </div>
        </header>
    );
}
