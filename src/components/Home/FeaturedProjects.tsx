import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useApi } from '../../hooks/useApi';
import { Project } from '../../types';
import { ProjectGrid } from '../ProjectGrid';

export function FeaturedProjects() {
    const { data } = useApi<{ results: Project[] }>({ endpoint: '/api/projects/?featured=true&limit=6' });
    if (!data?.results.length) return null;

    return (
        <section id="projets" className="frame section-space scroll-mt-20">
            <div className="flex flex-wrap gap-5 justify-between items-center mb-10">
                <h2 className="display engineering-title">Quelques projets d’ingénierie<span className="accent">.</span></h2>
                <Link className="text-link" to="/projects">Tout voir <ArrowUpRight size={18} /></Link>
            </div>
            <ProjectGrid projects={data.results} />
        </section>
    );
}
