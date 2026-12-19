import { useEffect, useState } from 'react';
import { apiService } from '../services';
import { PaginatedResponse } from '../types';

// The API distinguishes "IA", "AI" and "ai", and may combine several tags.
const labels: Record<string, string> = {
    ai: 'IA',
    ia: 'IA',
    dev: 'Développement',
    security: 'Cybersécurité',
    cybersecurity: 'Cybersécurité',
    'cybersécurité / hacking éthique': 'Cybersécurité',
    achievement: 'Réalisations',
};

export function topics(category: string) {
    return (category || '').split(',').map(value => value.trim()).filter(Boolean)
        .map(value => labels[value.toLowerCase()] ?? value);
}

// Search the list metadata locally because /all-posts/ ignores the search parameter.
export function useCatalog<T>(path: string) {
    const [items, setItems] = useState<T[]>([]);
    const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let cancelled = false;
        async function load() {
            setStatus('loading');
            const records: T[] = [];
            try {
                while (!cancelled) {
                    const { data } = await apiService.get<PaginatedResponse<T>>(
                        `${path}?limit=50&offset=${records.length}`
                    );
                    if (cancelled) return;
                    records.push(...data.results);
                    if (!data.results.length || records.length >= data.count || !data.next) break;
                }
                setItems(records);
                setStatus('ready');
            } catch {
                if (!cancelled) setStatus('error');
            }
        }
        load();
        return () => { cancelled = true; };
    }, [path, attempt]);

    return { items, status, retry: () => setAttempt(value => value + 1) };
}
