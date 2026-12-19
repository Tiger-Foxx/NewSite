import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import newsletterService from '../../services/newsletter.service';
import { SubscribePayload } from '../../types';

export const Footer: React.FC = () => {
    const [email, setEmail] = useState('');
    const [subscriptionStatus, setSubscriptionStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [statusMessage, setStatusMessage] = useState('');

    const currentYear = new Date().getFullYear();

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !email.includes('@')) {
            setSubscriptionStatus('error');
            setStatusMessage('Veuillez saisir une adresse email valide');
            return;
        }

        setSubscriptionStatus('loading');

        try {
            const payload: SubscribePayload = { email };
            const response = await newsletterService.subscribe(payload);
            setSubscriptionStatus('success');
            setStatusMessage(response.message || 'Inscription réussie !');
            setEmail('');
            setTimeout(() => {
                setSubscriptionStatus('idle');
                setStatusMessage('');
            }, 5000);
        } catch (error) {
            console.error('Erreur lors de l\'abonnement:', error);
            setSubscriptionStatus('error');
            setStatusMessage('Une erreur est survenue. Veuillez réessayer.');
            setTimeout(() => {
                setSubscriptionStatus('idle');
                setStatusMessage('');
            }, 5000);
        }
    };

    return (
        <footer className="bg-[#f0eee8] dark:bg-[#151411] dark:text-[#faf9f6]">
            <div className="frame pt-16 md:pt-24 pb-10">
                <div className="flex flex-wrap justify-between gap-12 pb-16">
                    <div className="w-full max-w-md">
                        <h2 className="text-4xl font-semibold tracking-tight">La newsletter de Fox<span className="accent">.</span></h2>
                        <p className="text-stone-700 dark:text-stone-300 mt-4">Mes prochains articles directement dans ta boîte mail.</p>
                        <form onSubmit={handleSubscribe} className="flex gap-3 border-b border-current/40 py-3 mt-6 focus-within:border-orange-400">
                            <input type="email" required autoComplete="email" aria-label="Adresse e-mail" placeholder="Ton adresse e-mail"
                                className="min-w-0 flex-1" value={email} onChange={event => setEmail(event.target.value)} />
                            <button disabled={subscriptionStatus === 'loading'} className="cursor-pointer font-semibold hover:text-orange-700 dark:hover:text-orange-400">
                                {subscriptionStatus === 'loading' ? 'Inscription…' : 'Je m’inscris'}
                            </button>
                        </form>
                        <p role="status" className="mt-2 text-sm">{statusMessage}</p>
                    </div>
                    <nav aria-label="Pied de page" className="grid grid-cols-2 gap-x-12 md:gap-x-20 gap-y-4 content-start">
                        <Link className="hover:text-orange-700 dark:hover:text-orange-400" to="/about">À propos</Link>
                        <a className="hover:text-orange-700 dark:hover:text-orange-400" href="https://github.com/Tiger-Foxx">GitHub ↗</a>
                        <Link className="hover:text-orange-700 dark:hover:text-orange-400" to="/projects">Projets</Link>
                        <a className="hover:text-orange-700 dark:hover:text-orange-400" href="https://www.linkedin.com/in/arthur-pascal-montgomery-donfack-48b4a2311/">LinkedIn ↗</a>
                        <Link className="hover:text-orange-700 dark:hover:text-orange-400" to="/blog">Blog</Link>
                        <Link className="hover:text-orange-700 dark:hover:text-orange-400" to="/contact">M’écrire</Link>
                    </nav>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-current/20 pt-8">
                    <Link to="/"><img src="/logo-fox-light.png" alt="Fox, accueil" className="w-24 invert dark:invert-0" /></Link>
                    <small>© {currentYear} Arthur Donfack</small>
                </div>
            </div>
        </footer>
    );
};
