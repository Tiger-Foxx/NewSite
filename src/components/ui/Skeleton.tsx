export function Skeleton({ className = '' }: { className?: string }) {
    return <div aria-hidden="true" className={`skeleton rounded-lg ${className}`} />;
}

export function PostsSkeleton({ count = 4 }: { count?: number }) {
    return (
        <div role="status" aria-label="Chargement des articles">
            <span className="sr-only">Chargement des articles…</span>
            {Array.from({ length: count }).map((_, index) => (
                <div key={index} className="flex gap-4 md:gap-10 items-center py-7">
                    <Skeleton className="w-1/4 md:w-1/5 aspect-square md:aspect-video shrink-0" />
                    <div className="flex-1 min-w-0 space-y-3">
                        <Skeleton className="h-3.5 w-36 md:w-48 rounded-full" />
                        <Skeleton className="h-6 md:h-8 w-4/5" />
                        <Skeleton className="hidden md:block h-4 w-3/5" />
                    </div>
                </div>
            ))}
        </div>
    );
}

export function ProjectGridSkeleton({ count = 6, list = false }: { count?: number; list?: boolean }) {
    return (
        <div role="status" aria-label="Chargement des projets"
            className={list ? '' : 'grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12'}>
            <span className="sr-only">Chargement des projets…</span>
            {Array.from({ length: count }).map((_, index) => (
                <div key={index} className={list ? 'flex gap-6 py-6 items-center' : ''}>
                    <Skeleton className={`flex-none rounded-xl ${list ? 'w-1/4 md:w-44 aspect-video' : 'aspect-[1.55] mb-5 w-full'}`} />
                    <div className="min-w-0 flex-1 space-y-2.5">
                        <Skeleton className="h-3 w-28 rounded-full" />
                        <Skeleton className="h-7 w-3/4" />
                        <Skeleton className="h-4 w-5/6" />
                    </div>
                </div>
            ))}
        </div>
    );
}

export function ProjectDetailSkeleton() {
    return (
        <main className="paper pt-24 md:pt-32 min-h-screen" role="status" aria-label="Chargement du projet">
            <span className="sr-only">Chargement du projet…</span>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pb-20">
                <Skeleton className="h-4 w-32 rounded-full" />
                <div className="space-y-4">
                    <Skeleton className="h-12 md:h-16 w-4/5" />
                    <Skeleton className="h-6 w-2/3" />
                </div>
                <Skeleton className="w-full aspect-video rounded-2xl" />
                <div className="space-y-3 pt-4">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-11/12" />
                    <Skeleton className="h-4 w-4/5" />
                    <Skeleton className="h-4 w-3/4" />
                </div>
            </div>
        </main>
    );
}
