import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HeroSection } from '../components/Home/HeroSection';
import { Research } from '../components/Home/Research';
import { FeaturedProjects } from '../components/Home/FeaturedProjects';
import { Expertise } from '../components/Home/Expertise';
import { OpenSourceTools } from '../components/Home/OpenSourceTools';
import { Posts } from '../components/Posts';
import { ArrowUpRight } from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { UnifiedPostItem } from '../types';

export function HomePage() {
    const { data } = useApi<{ results: UnifiedPostItem[] }>({ endpoint: '/api/all-posts/?limit=4' });
    const { hash } = useLocation();
    useEffect(() => {
        document.title = 'Arthur Donfack (Fox) — Ingénieur et doctorant-chercheur en informatique';
        if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    }, [hash]);

    return (
        <main className="paper">
            <div className="woodland">
                <HeroSection />
            </div>
            <Research />
            <FeaturedProjects />
            <OpenSourceTools />
            <Expertise />
            <section className="frame section-space border-t border-current/15">
                <div className="flex flex-wrap gap-5 justify-between items-center mb-10">
                    <h2 className="display">Le blog<span className="accent">.</span></h2>
                    <Link className="text-link" to="/blog">Tous les articles <ArrowUpRight size={18} /></Link>
                </div>
                {data && <Posts posts={data.results} />}
            </section>
        </main>
    );
}
