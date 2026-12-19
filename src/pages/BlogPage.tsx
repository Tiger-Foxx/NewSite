import { useEffect, useState } from 'react';
import { Posts } from '../components/Posts';
import { PostsSkeleton } from '../components/ui/Skeleton';
import { useCatalog, topics } from '../hooks/useCatalog';
import { UnifiedPostItem } from '../types';

export function BlogPage() {
    const [page, setPage] = useState(1);
    const [category, setCategory] = useState('');
    const [query, setQuery] = useState('');
    const { items, status, retry } = useCatalog<UnifiedPostItem>('/api/all-posts/');
    const categories = new Set(items.flatMap(post => topics(post.categorie)));
    const filtered = items.filter(post => {
        const tags = topics(post.categorie);
        const text = [post.titre, post.description, post.auteur, post.categorie, ...tags].join(' ');
        return (!category || tags.includes(category)) && text.toLowerCase().includes(query.trim().toLowerCase());
    });

    useEffect(() => {
        document.title = 'Blog — Arthur Donfack (Fox)';
    }, []);

    return (
        <main className="paper pt-20 md:pt-24 min-h-screen">
            <section className="frame py-12 md:py-16">
                <h1 className="display">Le blog<span className="accent">.</span></h1>
                <div className="flex flex-wrap items-center my-10 gap-5">
                    <input type="search" aria-label="Rechercher un article" placeholder="Rechercher un article"
                        className="flex-1 min-w-44 border-b border-current/30 py-3" value={query} onChange={event => {
                            setQuery(event.target.value);
                            setPage(1);
                        }} />
                    <select className="paper py-3 max-w-full" value={category} aria-label="Catégorie" onChange={event => {
                        setCategory(event.target.value);
                        setPage(1);
                    }}>
                        <option value="">Tous les sujets</option>
                        {[...categories].map(item => <option key={item}>{item}</option>)}
                    </select>
                </div>
                {status === 'loading' && <PostsSkeleton count={5} />}
                {status === 'error' && <button className="text-link cursor-pointer" onClick={retry}>Réessayer de charger les articles</button>}
                {status === 'ready' && !filtered.length && <p>Aucun article pour cette recherche.</p>}
                {status === 'ready' && (
                    <Posts posts={filtered} page={page}
                        onPageChange={next => {
                            setPage(next);
                            window.scrollTo({ top: 0, behavior: 'instant' });
                        }} />
                )}
            </section>
        </main>
    );
}
