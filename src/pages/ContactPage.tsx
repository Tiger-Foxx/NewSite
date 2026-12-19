import { useState, useEffect, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { apiService } from '../services/api';
import { Profile, ContactPayload } from '../types';

export function ContactPage() {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const { data } = useApi<{ results: Profile[] }>({ endpoint: '/api/profile/?limit=1' });
    const profile = data?.results[0];
    const networks = [
        ['GitHub', profile?.github],
        ['LinkedIn', profile?.linkedIn],
        ['Instagram', profile?.instagram],
        ['YouTube', profile?.youtube],
        ['Facebook', profile?.facebook],
    ];

    useEffect(() => {
        document.title = 'M’écrire — Arthur Donfack (Fox)';
    }, []);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (status === 'submitting') return;
        const form = event.currentTarget;
        const fields = new FormData(form);
        const message: ContactPayload = {
            nom: String(fields.get('nom')).trim(),
            email: String(fields.get('email')).trim(),
            objet: String(fields.get('objet')).trim(),
            contenu: String(fields.get('contenu')).trim(),
        };
        setStatus('submitting');
        try {
            await apiService.post('/api/send-message/', message);
            form.reset();
            setStatus('success');
        } catch {
            setStatus('error');
        }
    }

    return (
        <main className="paper min-h-screen pt-20 md:pt-24">
            <div className="frame section-space grid lg:grid-cols-2 gap-12 lg:gap-24">
                <div>
                    <h1 className="display">On discute<span className="accent"> ?</span></h1>
                    <p className="mt-7 max-w-md text-xl lg:text-2xl tracking-tight leading-snug">
                        Une question sur mes recherches, un retour sur un article ou un bout de code à me montrer ?
                    </p>
                    <p className="aside-note">Promis, je lis même les pavés.</p>
                    {profile && (
                        <address className="mt-10 not-italic flex flex-col items-start gap-4">
                            <a className="text-link break-all" href={`mailto:${profile.email}`}>{profile.email}</a>
                            {profile.telephone && <a className="text-link" href={`tel:${profile.telephone}`}>{profile.telephone}</a>}
                            <div className="flex flex-wrap gap-5 mt-3 text-sm">
                                {networks.map(([name, url]) => url && (
                                    <a className="text-link" key={name} href={url}>{name} <ArrowUpRight size={15} /></a>
                                ))}
                            </div>
                        </address>
                    )}
                </div>
                <form onSubmit={handleSubmit} onChange={() => setStatus('idle')}>
                    <fieldset disabled={status === 'submitting'} className="grid gap-8">
                        <label>Ton nom<input className="contact-field" name="nom" autoComplete="name" required pattern=".*\S.*" /></label>
                        <label>Ton e-mail<input className="contact-field" type="email" name="email" autoComplete="email" required /></label>
                        <label>Sujet<input className="contact-field" name="objet" required pattern=".*\S.*" /></label>
                        <label>Ton message<textarea className="contact-field" name="contenu" rows={4} required /></label>
                        <button className="action justify-self-start cursor-pointer disabled:opacity-60">
                            {status === 'submitting' ? 'Envoi…' : 'Envoyer le message'} <ArrowRight size={18} />
                        </button>
                    </fieldset>
                    <p role="status" className="mt-4">
                        {status === 'success' && 'Merci, ton message a bien été envoyé !'}
                        {status === 'error' && 'L’envoi a échoué. Tu peux réessayer dans un instant.'}
                    </p>
                </form>
            </div>
        </main>
    );
}
