import { useEffect, useRef } from 'react';

// Each contour samples the same wave with a small phase offset.
const circle = Array.from({ length: 240 }, (_, index) => {
    const angle = index * Math.PI / 120;
    return { angle, x: Math.cos(angle), y: Math.sin(angle) };
});

export function Signal({ animate }: { animate: boolean }) {
    const canvas = useRef<HTMLCanvasElement>(null);
    const phase = useRef(0);

    useEffect(() => {
        const surface = canvas.current!;
        const ctx = surface.getContext('2d');
        if (!ctx) return;

        let pointerX = 0;
        let pointerY = 0;
        let tiltX = 0;
        let tiltY = 0;
        let frame = 0;
        let last = 0;

        function draw(context: CanvasRenderingContext2D) {
            context.clearRect(-300, -300, 600, 600);
            context.strokeStyle = '#ff6908';
            context.lineWidth = 0.85;
            const time = phase.current;
            for (let i = 0; i < 44; i++) {
                const fraction = i / 43;
                const shift = fraction * 4.2 + time;
                context.globalAlpha = 0.22 + 0.46 * Math.sin(Math.PI * fraction);
                context.beginPath();
                for (const { angle, x, y } of circle) {
                    const radius = 158 + fraction * 85
                        + 26 * Math.sin(3 * angle + shift + tiltX)
                        + 16 * Math.cos(5 * angle - shift + tiltY)
                        + 9 * Math.sin(2 * angle - time);
                    context.lineTo(radius * x, radius * y);
                }
                context.closePath();
                context.stroke();
            }
        }

        const resize = new ResizeObserver(() => {
            const size = Math.round(surface.clientWidth * Math.min(devicePixelRatio, 2));
            surface.width = surface.height = size;
            ctx.setTransform(size / 600, 0, 0, size / 600, size / 2, size / 2);
            draw(ctx);
        });
        resize.observe(surface);

        function move(event: PointerEvent) {
            const bounds = surface.getBoundingClientRect();
            pointerX = (event.clientX - bounds.left) / bounds.width * 2 - 1;
            pointerY = (event.clientY - bounds.top) / bounds.height * 2 - 1;
        }
        function reset() {
            pointerX = pointerY = 0;
        }
        const tick = (now: number) => {
            if (now - last >= 1000 / 30 - 1) {
                phase.current += Math.min(now - last, 60) * 0.00032;
                tiltX += (pointerX - tiltX) * 0.09;
                tiltY += (pointerY - tiltY) * 0.09;
                draw(ctx);
                last = now;
            }
            frame = requestAnimationFrame(tick);
        };
        if (animate) {
            surface.addEventListener('pointermove', move);
            surface.addEventListener('pointerleave', reset);
            frame = requestAnimationFrame(tick);
        }
        return () => {
            cancelAnimationFrame(frame);
            resize.disconnect();
            surface.removeEventListener('pointermove', move);
            surface.removeEventListener('pointerleave', reset);
        };
    }, [animate]);

    return <canvas ref={canvas} className="w-full aspect-square" />;
}
