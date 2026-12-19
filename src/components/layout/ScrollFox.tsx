import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

export function ScrollFox() {
    const runner = useRef<HTMLDivElement>(null);
    const reduced = useReducedMotion();
    const { pathname } = useLocation();

    useEffect(() => {
        const fox = runner.current;
        if (!fox || reduced) return;

        let previous = window.scrollY;
        let idle: number;
        const place = () => {
            const range = document.documentElement.scrollHeight - window.innerHeight;
            const progress = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
            fox.style.left = `${100 * progress}%`;
            fox.style.transform = `translateX(-${100 * progress}%)`;
        };
        const run = () => {
            const current = window.scrollY;
            if (previous !== current) {
                fox.classList.toggle('returning', current < previous);
                fox.classList.add('running');
                window.clearTimeout(idle);
                idle = window.setTimeout(() => fox.classList.remove('running'), 180);
                previous = current;
            }
            place();
        };
        const resize = new ResizeObserver(place);
        resize.observe(document.body);
        window.addEventListener('scroll', run, { passive: true });
        place();
        return () => {
            window.removeEventListener('scroll', run);
            resize.disconnect();
            window.clearTimeout(idle);
            fox.classList.remove('running', 'returning');
        };
    }, [pathname, reduced]);

    if (reduced) return null;
    return (
        <div className="fixed bottom-1 inset-x-2 pointer-events-none z-30" aria-hidden="true">
            <div className="scroll-fox w-24 md:w-32 relative" ref={runner}>
                <svg viewBox="0 0 26 16" shapeRendering="crispEdges" fill="#ed5d10">
                    <g className="fox-tail">
                        <path d="M1 3h5v2h2v2h2v2h2v4H7v-1H5v-1H3V9H2V7H1Z" />
                        <path fill="#fff2d6" d="M1 3h4v2h1v1H4v2H2V7H1Z" />
                    </g>
                    <g fill="#402420">
                        <path className="fox-paws" d="M10 11h2v4h-3v-1h1zm7 0h2v4h-3v-1h1z" />
                        <path className="fox-paws rear" d="M12 11h2v4h-2zm7 0h2v4h-2z" />
                    </g>
                    <path d="M9 9h2V8h5V2h2v1h1v1h2V3h1V2h1v6h2v2h-2v1h-2v2H9Z" />
                    <path fill="#fff2d6" d="M13 12h5V9h2V8h1v1h3v1h-2v1h-2v2h-7Z" />
                    <path fill="#291a19" d="M16 2h2v2h-2zm6 0h1v2h-1zm-1 4h1v2h-1zm3 2h2v1h-2Z" />
                </svg>
            </div>
        </div>
    );
}
