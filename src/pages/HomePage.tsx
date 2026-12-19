import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HeroSection } from '../components/Home/HeroSection';
import { Research } from '../components/Home/Research';
import { FeaturedProjects } from '../components/Home/FeaturedProjects';
import { Expertise } from '../components/Home/Expertise';
import { OpenSourceTools } from '../components/Home/OpenSourceTools';
import { Posts } from '../components/Posts';
import { PostsSkeleton } from '../components/ui/Skeleton';
import { ArrowUpRight } from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { UnifiedPostItem } from '../types';

export function HomePage() {
    const { data, loading } = useApi<{ results: UnifiedPostItem[] }>({ endpoint: '/api/all-posts/?limit=4' });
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
            <section className="frame section-space">
                <div className="flex flex-wrap gap-5 justify-between items-center mb-10">
                    <h2 className="display">Le blog<span className="accent">.</span></h2>
                    <Link className="text-link" to="/blog">Tous les articles <ArrowUpRight size={18} /></Link>
                </div>
                {loading && <PostsSkeleton count={4} />}
                {!loading && data && <Posts posts={data.results} />}
            </section>
            <FeaturedProjects />
            <OpenSourceTools />
            <Expertise />
        </main>
    );
}
