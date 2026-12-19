import { memo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

// A stylised illustration of a disturbance travelling across a signal.
const WaveField = memo(function WaveField() {
    return (
        <svg viewBox="0 0 640 400" fill="none" aria-hidden="true" className="wave-field">
            {Array.from({ length: 64 }, (_, row) => {
                const depth = row / 63;
                const points = Array.from({ length: 145 }, (_, column) => {
                    const x = column / 144;
                    const distance = Math.hypot((x - 0.5) * 1.65, depth - 0.5);
                    const ripple = Math.cos(26 * distance) * Math.exp(-7 * distance ** 2);
                    const height = 172 * ripple + 6 * Math.sin(24 * x + depth * 7);
                    return [12 + x * 488 + depth * 128, 125 + depth * 252 - x * 82 - height]
                        .map(value => value.toFixed(1)).join(',');
                });
                return <polyline key={row} points={points.join(' ')} stroke="currentColor" strokeWidth="1.25" />;
            })}
        </svg>
    );
});

export function Research({ onProjectsPage = false }: { onProjectsPage?: boolean }) {
    return (
        <section id="recherche" className="bg-[#151411] text-[#faf9f6] scroll-mt-20">
            <div className="frame grid md:grid-cols-2 items-center gap-6 md:gap-16 py-16 lg:py-26">
                <div>
                    <p className="eyebrow text-orange-400">Recherche au LIX · Wi‑Fi sensing</p>
                    <h2 className="display my-6">GENIWS</h2>
                    <p className="text-xl md:text-2xl leading-snug tracking-tight">
                        Peut-on reconnaître un geste à partir du signal Wi‑Fi, même dans une pièce que le modèle n’a jamais vue ?
                    </p>
                    <p className="mt-5 text-zinc-300 leading-relaxed max-w-lg">
                        Avec mes collaborateurs du LIX, j’ai exploré cette question en combinant des données Wi‑Fi recueillies dans différents environnements. Nous avons écrit un article sur ces travaux, GENIWS.
                    </p>
                    <Link to={onProjectsPage ? '/about' : '/projects'} className="text-link mt-8">
                        {onProjectsPage ? 'Mon parcours' : 'Tous mes projets'} <ArrowUpRight size={18} />
                    </Link>
                </div>
                <WaveField />
            </div>
        </section>
    );
}
