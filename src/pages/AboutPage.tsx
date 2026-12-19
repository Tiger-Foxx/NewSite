import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { Profile } from '../types';
import { Expertise } from '../components/Home/Expertise';
import meImage from '../assets/images/me.webp';
import popImage from '../assets/images/pop.webp';

const milestones = [
    {
        year: 'Aujourd’hui',
        title: 'Doctorant au LIX',
        description: 'Ma thèse en IA appliquée aux réseaux va m’amener à travailler sur plusieurs projets. En ce moment, c’est GENIWS. Avec mes collaborateurs du LIX, j’étudie comment reconnaître des activités humaines à partir des signaux Wi‑Fi. Je partagerai ici les nouvelles de ma thèse au fil des expériences.'
    },
    {
        year: 'Août 2024 - Août 2025',
        title: 'JE BOOSTE TOUT AU MACHINE LEARNING/IA',
        description: 'Oui, je sais : \'Toujours eu du mal à me poser exactement dans mon domaine tranquille\', il faut toujours que je l\'affine avec d\'autres.'
    },
    {
        year: 'Sept 2023 - Juin 2024',
        title: 'La Cyber, c\'est mon univers',
        description: 'Ces derniers mois, et années ma passion pour la cybersécurité est devenue mon focus principal. J\'ai développé plusieurs outils spécialisés.'
    },
    {
        year: 'Fév 2024 - Mai 2024',
        title: 'Immergé Spring Boot, JEE... etc',
        description: 'Un réseau social scolaire ou encore une application de monétisation. Ce fut une période où j\'ai vraiment mis les bouchées doubles dans les technos java, et en Front niveau JS halala que c\'était bon. Bien sûr la cyber-sécu est restée ma passion principale'
    },
    {
        year: 'Août 2023 - Jan 2024',
        title: 'Une drôle de Passion pour le machine learning avancé',
        description: 'Étant un grand Passionné de cyber, j\'ai toujours eu l\'habitude de toucher un peu à tout. Mais si on m\'avait dit que le ML allait m\'intéresser autant...'
    },
    {
        year: 'Fév 2022 - Juil 2023',
        title: 'Développement Mobile... Flutter',
        description: 'Avec Flutter, j\'ai pu enchaîner les projets, notamment pour des clients dans le monde de la crypto. Une réalisation dont je suis particulièrement fier dans cette période est Zenfamili mon bébé'
    },
    {
        year: 'Sept 2021 - Janv 2022',
        title: 'Développement Web... c\'était le moment',
        description: 'Ah, Django ! J\'ai passé ces mois à travailler sur des projets persos à but non lucratif et d\'autres pour des clients, je me demande bien pourquoi je suis tant obnubilé par cette techno.'
    },
    {
        year: 'Juin 2020 - Août 2021',
        title: 'Ingénieur Logiciel niveau galactique',
        description: 'Que ce soit pour des jeux vidéo, des outils ou des utilitaires avancés, Python était mon langage de prédilection pour ce genre de travaux.'
    },
];

export function AboutPage() {
    const { data } = useApi<{ results: Profile[] }>({ endpoint: '/api/profile/?limit=1' });
    const profile = data?.results[0];

    useEffect(() => {
        document.title = 'À propos — Arthur Donfack (Fox)';
    }, []);

    return (
        <main className="paper pt-20 md:pt-24">
            <section className="frame grid md:grid-cols-[1.25fr_1fr] items-center gap-12 lg:gap-24 py-12 md:py-20">
                <div>
                    <h1 className="display">Arthur Donfack<span className="accent">.</span></h1>
                    <p className="mt-3 text-3xl md:text-5xl font-semibold -rotate-3 w-fit accent" style={{ fontFamily: 'Caveat' }}>
                        Mais tu peux m’appeler Fox.
                    </p>
                    <div className="my-10 flex items-center gap-5">
                        <img src="/logo-lIX.png" alt="LIX, École polytechnique" className="w-16 md:w-20 shrink-0 dark:bg-white dark:p-2 rounded-md" />
                        <p className="text-lg md:text-xl lg:text-2xl tracking-tight max-w-lg">
                            Je suis doctorant au <strong>Laboratoire d’informatique de l’École polytechnique (LIX)</strong>. Ma thèse porte sur l’intelligence artificielle appliquée aux réseaux.
                        </p>
                    </div>
                    <p className="text-lg leading-relaxed max-w-xl">
                        J’ai commencé par coder des jeux et des utilitaires en Python. Aujourd’hui, je me demande ce qu’on peut apprendre d’un signal Wi‑Fi quand quelqu’un bouge dans une pièce.
                    </p>
                    <div className="flex items-center flex-wrap gap-6 mt-8">
                        <Link className="action" to="/#recherche">Découvrir GENIWS <ArrowUpRight size={18} /></Link>
                        <Link className="text-link" to="/contact">M’écrire <ArrowUpRight size={18} /></Link>
                        {profile?.cv && <a className="text-link" href={profile.cv}>CV <ArrowUpRight size={18} /></a>}
                    </div>
                    <div className="flex gap-5 mt-5 text-sm">
                        {profile?.github && <a className="text-link" href={profile.github}>GitHub</a>}
                        {profile?.linkedIn && <a className="text-link" href={profile.linkedIn}>LinkedIn</a>}
                    </div>
                </div>
                <figure className="relative group">
                    <img src={meImage} alt="Arthur Donfack" className="w-full aspect-[4/5] object-cover rounded-2xl" />
                    <figcaption className="absolute -bottom-5 -left-3 bg-white text-black p-2 pb-3 -rotate-6 transition-transform group-hover:rotate-0 shadow-md w-[42%]">
                        <img src={popImage} loading="lazy" alt="Personnages de mangas" className="w-full aspect-video object-cover" />
                        <span className="block text-center text-lg lg:text-2xl font-semibold" style={{ fontFamily: 'Caveat' }}>Et énooorme geek !</span>
                    </figcaption>
                </figure>
            </section>
            <Expertise />
            <section className="frame section-space border-t border-current/15">
                <h2 className="display mb-10">Mon parcours<span className="accent">.</span></h2>
                {milestones.map(milestone => (
                    <article key={milestone.year} className="grid md:grid-cols-[1fr_2.5fr] gap-4 py-10 border-t border-current/15">
                        <p className="font-semibold opacity-70">{milestone.year}</p>
                        <div>
                            <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mb-3">{milestone.title}</h3>
                            <p className="text-lg leading-relaxed max-w-3xl opacity-80">{milestone.description}</p>
                        </div>
                    </article>
                ))}
            </section>
        </main>
    );
}
