import { EngineeringTitle } from '../components/EngineeringTitle';
import { useEffect, useState } from 'react';
import { Grid2X2, List } from 'lucide-react';
import { useCatalog, topics } from '../hooks/useCatalog';
import { Project } from '../types';
import { Research } from '../components/Home/Research';
import { ProjectGrid } from '../components/ProjectGrid';
import { ProjectGridSkeleton } from '../components/ui/Skeleton';

export function ProjectsPage() {
    const [category, setCategory] = useState('');
    const [query, setQuery] = useState('');
    const [list, setList] = useState(false);
    const { items: projects, status, retry } = useCatalog<Project>('/api/projects/');

    useEffect(() => {
        document.title = 'Travaux — Arthur Donfack (Fox)';
    }, []);

    const categories = new Set(['Recherche', ...projects.flatMap(project => topics(project.categorie))]);
    function matches(group: string, text: string) {
        const tags = topics(group);
        const searchText = [text, ...tags].join(' ').toLowerCase();
        return (!category || tags.includes(category)) && searchText.includes(query.trim().toLowerCase());
    }
    const research = matches('Recherche, IA', 'GENIWS LIX Wi-Fi wifi sensing IA réseaux article recherche');
    const filtered = projects.filter(project => matches(project.categorie,
        [project.nom, project.description, project.sujet, project.categorie].join(' ')));

    return (
        <main className="paper pt-20 md:pt-24 min-h-screen">
            <div className="frame py-12 md:py-16">
                <h1 className="display">Mes travaux<span className="accent">.</span></h1>
                <div className="flex flex-wrap items-center mt-10 gap-5">
                    <input type="search" aria-label="Rechercher un projet" placeholder="Rechercher un projet"
                        className="flex-1 min-w-44 border-b border-current/30 py-3" value={query} onChange={event => setQuery(event.target.value)} />
                    <select className="paper py-3 max-w-full" value={category} aria-label="Catégorie" onChange={event => setCategory(event.target.value)}>
                        <option value="">Tous les domaines</option>
                        {[...categories].map(name => <option key={name}>{name}</option>)}
                    </select>
                    <div className="flex ml-auto">
                        <button className="p-3 cursor-pointer aria-pressed:bg-current/10 rounded-full" aria-label="Grille" aria-pressed={!list} onClick={() => setList(false)}><Grid2X2 size={20} /></button>
                        <button className="p-3 cursor-pointer aria-pressed:bg-current/10 rounded-full" aria-label="Liste" aria-pressed={list} onClick={() => setList(true)}><List size={20} /></button>
                    </div>
                </div>
            </div>
            {research && <Research onProjectsPage />}
            <div className="frame py-16">
                {(status === 'loading' || filtered.length > 0) && (
                    <div className="mb-10"><EngineeringTitle /></div>
                )}
                {status === 'loading' && <ProjectGridSkeleton count={6} list={list} />}
                {status === 'error' && <button className="text-link cursor-pointer" onClick={retry}>Réessayer de charger les projets</button>}
                {status === 'ready' && !research && !filtered.length && <p>Aucun projet pour cette recherche.</p>}
                {status === 'ready' && <ProjectGrid projects={filtered} list={list} />}
            </div>
        </main>
    );
}
