import { EngineeringTitle } from '../EngineeringTitle';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useApi } from '../../hooks/useApi';
import { Project } from '../../types';
import { ProjectGrid } from '../ProjectGrid';
import { ProjectGridSkeleton } from '../ui/Skeleton';

export function FeaturedProjects() {
    const { data, loading } = useApi<{ results: Project[] }>({ endpoint: '/api/projects/?featured=true&limit=6' });
    if (!loading && !data?.results.length) return null;

    return (
        <section id="projets" className="frame section-space scroll-mt-20">
            <div className="flex flex-wrap gap-5 justify-between items-center mb-10">
                <EngineeringTitle />
                <Link className="text-link" to="/projects">Tout voir <ArrowUpRight size={18} /></Link>
            </div>
            {loading ? <ProjectGridSkeleton count={6} /> : <ProjectGrid projects={data!.results} />}
        </section>
    );
}
