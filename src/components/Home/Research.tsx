import { memo, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Wifi } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

// The two families of signal traces open into an eye around the receiver.
const SignalEye = memo(function SignalEye() {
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
            eye.style.setProperty('--look-x', `${54 * dx / distance}px`);
            eye.style.setProperty('--look-y', `${25 * dy / distance}px`);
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
        <svg ref={field} viewBox="0 0 640 400" fill="none" aria-hidden="true" className="wave-field">
            <g className="eyelids" stroke="currentColor" strokeWidth="1.45">
                {Array.from({ length: 38 }, (_, index) => {
                    const t = index / 37;
                    const edge = 184 - t * 80;
                    const crest = 65 - t * 60;
                    const bend = 325 - t * 320;
                    const path = `M0 ${edge} C125 ${bend} 170 ${crest} 320 ${crest} S515 ${bend} 640 ${edge}`;
                    return (
                        <g key={index} opacity={1 - t ** 1.65}>
                            <path d={path} />
                            <path d={path} transform="translate(0 400) scale(1 -1)" />
                        </g>
                    );
                })}
            </g>
            <g className="eyelids">
                <g className="iris">
                    <circle cx="320" cy="200" r="95" stroke="currentColor" strokeWidth="2" />
                    <circle cx="320" cy="200" r="73" stroke="currentColor" strokeWidth="33" strokeDasharray="1.45 2.65" />
                    <circle cx="320" cy="200" r="52" className="fill-stone-950 dark:fill-stone-100" />
                    <Wifi x={289} y={169} width={62} height={62} className="text-white dark:text-black" />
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
