import { memo, useEffect, useId, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

// One SVG unit is one pixel of the sprite. Mirror the upper lid around row 25.
const lid = 'M9 25h3v-2h3v-2h3v-2h3v-2h3v-2h4v-2h5v-1h14v1h5v2h4v2h3v2h3v2h3v2h3v2h3';
const iris = 'M36 13h8v1h2v1h2v2h2v2h1v2h1v8h-1v2h-1v2h-2v2h-2v1h-2v1h-8v-1h-2v-1h-2v-2h-2v-2h-1v-2h-1v-8h1v-2h1v-2h2v-2h2v-1h2z';
const SignalEye = memo(function SignalEye() {
    const aperture = useId();
    const field = useRef<SVGSVGElement>(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        const eye = field.current;
        if (!eye || reduced) return;

        let pointer: PointerEvent | undefined;
        let frame = 0;
        const update = () => {
            frame = 0;
            if (!pointer) return;
            const rect = eye.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight) return;

            // Limit the gaze to an ellipse, even when the cursor is far away.
            const dx = pointer.clientX - rect.left - rect.width / 2;
            const dy = pointer.clientY - rect.top - rect.height / 2;
            const distance = Math.hypot(dx, dy, rect.width * 0.28);
            eye.style.setProperty('--look-x', `${Math.round(7 * dx / distance)}px`);
            eye.style.setProperty('--look-y', `${Math.round(3 * dy / distance)}px`);
        };
        const schedule = () => {
            if (pointer && !frame) frame = requestAnimationFrame(update);
        };
        const follow = (event: PointerEvent) => {
            pointer = event;
            schedule();
        };
        const reset = () => {
            pointer = undefined;
            eye.style.removeProperty('--look-x');
            eye.style.removeProperty('--look-y');
        };
        window.addEventListener('pointermove', follow);
        window.addEventListener('scroll', schedule, { passive: true });
        document.addEventListener('pointerleave', reset);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', follow);
            window.removeEventListener('scroll', schedule);
            document.removeEventListener('pointerleave', reset);
            reset();
        };
    }, [reduced]);

    return (
        <svg ref={field} viewBox="0 0 80 50" fill="none" shapeRendering="crispEdges" aria-hidden="true" className="wave-field">
            <defs>
                <clipPath id={aperture}>
                    <path d={lid} />
                    <path d={lid} transform="translate(0 50) scale(1 -1)" />
                </clipPath>
            </defs>
            <g className="eyelids">
                {/* Signal echoes and the two stepped halves of the eye. */}
                {[false, true].map(lower => (
                    <g key={String(lower)} transform={lower ? 'translate(0 50) scale(1 -1)' : undefined}>
                        <path d={lid} transform="translate(0 -8)" stroke="currentColor" opacity=".45" />
                        <path d={lid} transform="translate(0 -5)" stroke="currentColor" />
                        <path d={lid} fill="#ffefcf" stroke="#291a19" strokeWidth="5" />
                        <path d={lid} stroke="#ff701d" strokeWidth="3" />
                    </g>
                ))}
                <g clipPath={`url(#${aperture})`}>
                    <g className="iris">
                        <path d={iris} fill="#ff831e" stroke="#291a19" strokeWidth="1.5" />
                        <path d="M31 29h2v2h3v2h8v-2h3v-2h2v2h-1v2h-2v1h-2v2h-8v-2h-2v-1h-2v-2h-1z" fill="#ffca55" />
                        <path d="M36 16h8v1h2v2h2v2h1v8h-1v2h-2v2h-2v1h-8v-1h-2v-2h-2v-2h-1v-8h1v-2h2v-2h2z" fill="#211915" />
                        <path fill="white" d="M31 17h4v4h-4zM35 21h2v2h-2zM46 30h2v2h-2z" />
                        <path fill="#fff5df" d="M37 20h6v1h2v1h1v2h-2v-1h-2v-1h-4v1h-2v1h-2v-2h1v-1h2zM38 24h4v1h2v2h-2v-1h-4v1h-2v-2h2zM39 28h2v2h-2z" />
                    </g>
                </g>
            </g>
        </svg>
    );
});

export function Research({ onProjectsPage = false }: { onProjectsPage?: boolean }) {
    return (
        <section id="recherche" className="research bg-white dark:bg-[#181714] scroll-mt-20">
            <div className="frame grid md:grid-cols-2 items-center gap-6 md:gap-12 py-16 lg:py-24">
                <div>
                    <p className="eyebrow text-stone-600 dark:text-stone-300">Dernier projet en date</p>
                    <h2 className="display my-6">GENIWS<span className="accent">.</span></h2>
                    <p className="text-2xl lg:text-3xl font-semibold leading-snug tracking-tight">
                        Tu sais que ton Wi‑Fi te voit ?
                    </p>
                    <p className="aside-note">Même en chaussettes.</p>
                    <div className="mt-7 space-y-4 text-stone-700 dark:text-stone-300 leading-relaxed max-w-lg text-lg">
                        <p>Quand tu traverses une pièce, ton corps perturbe les ondes Wi‑Fi. On peut repérer la trace de tes mouvements dans le signal.</p>
                        <p>Avec mes collaborateurs du LIX, je travaille sur GENIWS. Notre défi en Wi‑Fi sensing ? Reconnaître ces mouvements même quand le modèle découvre une nouvelle pièce. Nous avons écrit un article ensemble sur cette question.</p>
                    </div>
                    <Link to={onProjectsPage ? '/about' : '/projects'} className="text-link mt-8">
                        {onProjectsPage ? 'Mon parcours' : 'Voir mes travaux'} <ArrowUpRight size={18} />
                    </Link>
                </div>
                <SignalEye />
            </div>
        </section>
    );
}
