import { Plus } from 'lucide-react';

const domains = [
    ['IA et réseaux', 'J’étudie ce qu’un modèle peut apprendre des variations du signal Wi-Fi et comment il se comporte quand on change de pièce ou de matériel.'],
    ['Cybersécurité', 'Mes premiers outils de sécurité m’ont amené à étudier les logiciels malveillants et les mécanismes de défense sous Windows.'],
    ['Développement logiciel', 'Je passe de Python et Django à Java et Flutter selon ce que je construis, du petit utilitaire de bureau à l’application mobile.'],
    ['Design d’interfaces', 'Je m’intéresse à la typographie, aux interactions et aux animations. Ce site est mon terrain de jeu pour les trois.'],
    ['DevOps', 'Je travaille aussi sur ce qui se passe après le dernier commit, de la conteneurisation aux pipelines de déploiement.'],
];

export function Expertise() {
    return (
        <section id="expertise" className="frame section-space grid lg:grid-cols-2 gap-10 border-t border-current/15">
            <h2 className="display">Domaines<br />d’expertise<span className="accent">.</span></h2>
            <div>
                {domains.map(([name, description]) => (
                    <details key={name} className="group border-b border-current/15">
                        <summary className="py-5 flex items-center justify-between cursor-pointer text-xl md:text-3xl tracking-tight font-medium">
                            {name} <Plus className="transition-transform group-open:rotate-45 accent" />
                        </summary>
                        <p className="pb-6 max-w-lg leading-relaxed opacity-75">{description}</p>
                    </details>
                ))}
            </div>
        </section>
    );
}
