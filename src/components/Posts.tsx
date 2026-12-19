import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { topics } from '../hooks/useCatalog';
import { UnifiedPostItem } from '../types';

interface PostsProps {
    posts: UnifiedPostItem[];
    page?: number;
    onPageChange?: (page: number) => void;
}

export function Posts({ posts, page = 1, onPageChange }: PostsProps) {
    const limit = 9;
    const pages = Math.ceil(posts.length / limit);
    const visible = posts.slice((page - 1) * limit, page * limit);
    return (
        <>
            {visible.map(post => (
                <Link key={`${post.article_type}-${post.id}`} to={post.article_type === 'v2' ? `/article/${post.slug}` : `/blog/${post.id}`}
                    className="group flex gap-4 md:gap-10 items-center py-7 border-t border-current/15">
                    {post.photo_cover_url && (
                        <img loading="lazy" src={post.photo_cover_url} alt=""
                            className="w-1/4 md:w-1/5 aspect-square md:aspect-video rounded-lg object-cover bg-current/5"
                            onError={event => { event.currentTarget.hidden = true; }} />
                    )}
                    <div className="flex-1 min-w-0">
                        <p className="text-sm opacity-70">
                            {topics(post.categorie).join(' · ')} · {new Date(post.date).toLocaleDateString('fr-FR', { dateStyle: 'medium' })}
                        </p>
                        <h3 className="text-lg md:text-3xl tracking-tight font-semibold leading-tight mt-2 wrap-anywhere">{post.titre}</h3>
                        {post.description && <p className="hidden md:line-clamp-2 mt-3 opacity-75">{post.description}</p>}
                    </div>
                    <ArrowUpRight className="shrink-0 group-hover:text-orange-500 transition-colors" />
                </Link>
            ))}
            {onPageChange && pages > 1 && (
                <nav aria-label="Pagination du blog" className="flex items-center justify-center gap-6 mt-10">
                    <button className="p-3 cursor-pointer disabled:opacity-30" aria-label="Page précédente" disabled={page === 1} onClick={() => onPageChange(page - 1)}><ChevronLeft /></button>
                    <span>{page} / {pages}</span>
                    <button className="p-3 cursor-pointer disabled:opacity-30" aria-label="Page suivante" disabled={page >= pages} onClick={() => onPageChange(page + 1)}><ChevronRight /></button>
                </nav>
            )}
        </>
    );
}
