import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const INTERACTIVE = 'a, button, summary, [role="button"], label, select';
const TEXT_INPUT = 'input[type="text"], input[type="email"], input[type="search"], input[type="password"], textarea';

export function CustomCursor() {
    const foxRef = useRef<HTMLDivElement>(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        if (reduced) return;
        const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
        if (!finePointer.matches) return;

        const fox = foxRef.current;
        if (!fox) return;

        document.documentElement.classList.add('has-custom-cursor');

        let visible = false;
        const setVisible = (next: boolean) => {
            if (visible === next) return;
            visible = next;
            fox.classList.toggle('is-visible', next);
        };

        const onMove = (event: PointerEvent) => {
            if (event.pointerType !== 'mouse') return;
            fox.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
            const target = event.target as Element | null;
            const onText = Boolean(target?.closest(TEXT_INPUT));
            setVisible(!onText);
            fox.classList.toggle('is-hover', !onText && Boolean(target?.closest(INTERACTIVE)));
        };

        const onDown = () => fox.classList.add('is-down');
        const onUp = () => fox.classList.remove('is-down');
        const onLeave = () => setVisible(false);

        window.addEventListener('pointermove', onMove, { passive: true });
        window.addEventListener('pointerdown', onDown, { passive: true });
        window.addEventListener('pointerup', onUp, { passive: true });
        document.addEventListener('pointerleave', onLeave);

        return () => {
            document.documentElement.classList.remove('has-custom-cursor');
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerdown', onDown);
            window.removeEventListener('pointerup', onUp);
            document.removeEventListener('pointerleave', onLeave);
        };
    }, [reduced]);

    if (reduced) return null;

    return (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
            <div ref={foxRef} className="cursor-fox">
                {/* Geometric fox head oriented so the left ear tip at (2, 2) is the exact pointer hotspot */}
                <svg viewBox="0 0 32 32" width="30" height="30" fill="none">
                    <path d="M2 2 L14 8 L7 16 Z" fill="#ff6817" stroke="#211915" strokeWidth="1.2" strokeLinejoin="round" />
                    <path d="M26 6 L19 10 L25 18 Z" fill="#e6530a" stroke="#211915" strokeWidth="1.2" strokeLinejoin="round" />
                    <path d="M4.5 4.8 L10.8 8.3 L7.4 12.2 Z" fill="#211915" />
                    <path d="M7 16 L14 8 L19 10 L25 18 L19 27 L10 24 Z" fill="#ff791f" stroke="#211915" strokeWidth="1.2" strokeLinejoin="round" />
                    <path d="M7 16 L13.5 19.5 L19 27 L10 24 Z" fill="#fff3db" />
                    <path d="M25 18 L19.5 19.5 L19 27 Z" fill="#ffe6bf" />
                    <circle cx="13.5" cy="15.2" r="1.25" fill="#211915" />
                    <circle cx="19.8" cy="16.4" r="1.25" fill="#211915" />
                    <path d="M16.5 24.2 L20.4 25 L19 27.6 Z" fill="#211915" />
                </svg>
            </div>
        </div>
    );
}
