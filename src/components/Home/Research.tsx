import { memo, useEffect, useId, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

// Smooth almond aperture centered at (180, 110) in a 360x220 viewBox.
const upperLid = 'M36 110 C92 44 268 44 324 110';
const lowerLid = 'M36 110 C92 176 268 176 324 110';
const eyeContour = 'M36 110 C92 44 268 44 324 110 C268 176 92 176 36 110 Z';

const SignalEye = memo(function SignalEye() {
    const id = useId();
    const apertureId = `${id}-aperture`;
    const irisGradId = `${id}-iris`;
    const glowGradId = `${id}-glow`;
    const scleraGradId = `${id}-sclera`;
    const field = useRef<SVGSVGElement>(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        const eye = field.current;
        if (!eye || reduced) return;

        let pointer: { x: number; y: number } | undefined;
        let frame = 0;
        let resumeIdle = 0;
        let idleTimer = 0;
        const isTouch = window.matchMedia('(pointer: coarse)').matches;
        const glanceTargets: [number, number][] = [
            [-14, -4], [16, -3], [4, 6], [-10, 5], [14, 2], [0, 0],
        ];
        let glanceIndex = 0;

        const setLook = (x: number, y: number) => {
            eye.style.setProperty('--look-x', `${x.toFixed(2)}px`);
            eye.style.setProperty('--look-y', `${y.toFixed(2)}px`);
        };
        const update = () => {
            frame = 0;
            const rect = eye.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight) return;

            if (pointer) {
                // Smooth elliptical gaze tracking constrained inside the aperture.
                const dx = pointer.x - rect.left - rect.width / 2;
                const dy = pointer.y - rect.top - rect.height / 2;
                const distance = Math.hypot(dx, dy, rect.width * 0.32);
                setLook(26 * dx / distance, 12 * dy / distance);
            } else if (isTouch) {
                // Gently shift gaze vertically with scroll position on mobile.
                const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / (window.innerHeight / 2);
                const [gx] = glanceTargets[glanceIndex];
                setLook(gx, Math.max(-10, Math.min(10, -progress * 10)));
            }
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        const follow = (event: PointerEvent) => {
            pointer = { x: event.clientX, y: event.clientY };
            schedule();
            if (isTouch) {
                window.clearTimeout(resumeIdle);
                resumeIdle = window.setTimeout(() => { pointer = undefined; }, 2200);
            }
        };
        const reset = () => {
            pointer = undefined;
            eye.style.removeProperty('--look-x');
            eye.style.removeProperty('--look-y');
        };
        if (isTouch) {
            idleTimer = window.setInterval(() => {
                if (pointer) return;
                const rect = eye.getBoundingClientRect();
                if (rect.bottom < 0 || rect.top > window.innerHeight) return;
                glanceIndex = (glanceIndex + 1) % glanceTargets.length;
                const [gx, gy] = glanceTargets[glanceIndex];
                setLook(gx, gy);
            }, 2400);
        }
        window.addEventListener('pointermove', follow, { passive: true });
        window.addEventListener('pointerdown', follow, { passive: true });
        window.addEventListener('scroll', schedule, { passive: true });
        document.addEventListener('pointerleave', reset);
        return () => {
            cancelAnimationFrame(frame);
            window.clearTimeout(resumeIdle);
            window.clearInterval(idleTimer);
            window.removeEventListener('pointermove', follow);
            window.removeEventListener('pointerdown', follow);
            window.removeEventListener('scroll', schedule);
            document.removeEventListener('pointerleave', reset);
            reset();
        };
    }, [reduced]);

    return (
        <svg ref={field} viewBox="0 0 360 220" fill="none" aria-hidden="true" className="wave-field">
            <defs>
                <clipPath id={apertureId}>
                    <path d={eyeContour} />
                </clipPath>
                <radialGradient id={glowGradId} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ff791f" stopOpacity="0.22" />
                    <stop offset="62%" stopColor="#ff6817" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#ff6817" stopOpacity="0" />
                </radialGradient>
                <radialGradient id={scleraGradId} cx="50%" cy="48%" r="54%">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.08" />
                    <stop offset="72%" stopColor="currentColor" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#ff6817" stopOpacity="0.24" />
                </radialGradient>
                <radialGradient id={irisGradId} cx="46%" cy="42%" r="56%">
                    <stop offset="0%" stopColor="#ffd07b" />
                    <stop offset="38%" stopColor="#ff831e" />
                    <stop offset="78%" stopColor="#d64908" />
                    <stop offset="100%" stopColor="#5c1f08" />
                </radialGradient>
            </defs>

            {/* Ambient warm signal aura blending into the section */}
            <ellipse cx="180" cy="110" rx="164" ry="88" fill={`url(#${glowGradId})`} />

            {/* Concentric Wi-Fi signal wave echoes */}
            <g stroke="currentColor" strokeLinecap="round">
                <path d="M12 110 C84 12 276 12 348 110" strokeWidth="1" opacity="0.18" />
                <path d="M24 110 C88 28 272 28 336 110" strokeWidth="1.25" opacity="0.34" />
                <path d="M12 110 C84 208 276 208 348 110" strokeWidth="1" opacity="0.18" />
                <path d="M24 110 C88 192 272 192 336 110" strokeWidth="1.25" opacity="0.34" />
            </g>

            {/* Blinking eye group */}
            <g className="eyelids">
                {/* Soft translucent sclera */}
                <path d={eyeContour} fill={`url(#${scleraGradId})`} />

                {/* Iris & pupil clipped to the smooth eye aperture */}
                <g clipPath={`url(#${apertureId})`}>
                    <g className="iris">
                        {/* Outer signal halo around iris */}
                        <circle cx="180" cy="110" r="56" stroke="#ff791f" strokeWidth="1" strokeOpacity="0.35" strokeDasharray="3 5" />
                        {/* Main iris */}
                        <circle cx="180" cy="110" r="45" fill={`url(#${irisGradId})`} />
                        {/* Subtle radial wave texture inside iris */}
                        <circle cx="180" cy="110" r="37" stroke="#fff3db" strokeWidth="0.9" strokeOpacity="0.28" />
                        <circle cx="180" cy="110" r="29" stroke="#fff3db" strokeWidth="0.8" strokeOpacity="0.22" />
                        {/* Deep pupil */}
                        <circle cx="180" cy="110" r="21" fill="#161412" />
                        {/* Subtle Wi-Fi sensing arcs inside pupil */}
                        <path d="M170 105 A13 13 0 0 1 190 105" stroke="#ff9a3d" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
                        <path d="M174 110 A8 8 0 0 1 186 110" stroke="#ffd89c" strokeWidth="1.5" strokeLinecap="round" opacity="0.9" />
                        <circle cx="180" cy="114.5" r="2" fill="#fff5e0" opacity="0.95" />
                        {/* Organic specular catchlights */}
                        <circle cx="164" cy="95" r="6" fill="#fff8eb" opacity="0.85" />
                        <circle cx="195" cy="123" r="2.5" fill="#ffe2b8" opacity="0.55" />
                    </g>
                </g>

                {/* Crisp editorial eyelid strokes */}
                <path d={upperLid} stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                <path d={lowerLid} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.72" />
            </g>
        </svg>
    );
});

export function Research({ onProjectsPage = false }: { onProjectsPage?: boolean }) {
    return (
        <section id="recherche" className="research scroll-mt-20">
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
