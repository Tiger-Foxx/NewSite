import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { topics } from '../hooks/useCatalog';
import { Project } from '../types';

export function ProjectGrid({ projects, list = false }: { projects: Project[]; list?: boolean }) {
    return (
        <div className={list ? 'divide-y divide-current/15' : 'grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12'}>
            {projects.map(project => (
                <Link key={project.id} to={`/projects/${project.id}`}
                    className={list ? 'group flex gap-6 py-6 items-center' : 'group'}>
                    <div className={`flex-none overflow-hidden rounded-xl bg-stone-200 dark:bg-stone-800 ${list ? 'w-1/4 md:w-44 aspect-video' : 'aspect-[1.55] mb-5'}`}>
                        {project.photo1_800_x_550 && (
                            <img src={project.photo1_800_x_550} alt="" loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                onError={event => { event.currentTarget.hidden = true; }} />
                        )}
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="eyebrow opacity-70">{[...topics(project.categorie), project.date?.slice(0, 4)].filter(Boolean).join(' · ')}</p>
                        <h3 className="flex items-start justify-between gap-2 text-2xl tracking-tight font-semibold mt-2 wrap-anywhere">
                            {project.nom} <ArrowUpRight className="mt-1 shrink-0 group-hover:text-orange-500" />
                        </h3>
                        {project.sujet && !topics(project.categorie).includes(topics(project.sujet)[0]) && <p className="opacity-75 mt-2 line-clamp-2">{project.sujet}</p>}
                    </div>
                </Link>
            ))}
        </div>
    );
}
