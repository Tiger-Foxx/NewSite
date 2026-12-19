import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';

const openSourceProductsData = [
    {
        name: 'Mood-Music',
        description: 'Playlist Spotify générée par IA selon ton humeur.',
        iconUrl: 'https://mood-music-fox.vercel.app/icons/mood-192.png',
        liveUrl: 'https://mood-music.myfox.tech/',
        githubUrl: 'https://github.com/theTigerFox/mood-music',
    },
    {
        name: 'NAN-CV',
        description: 'Un éditeur de CV assisté par IA.',
        iconUrl: 'https://nancy-cv.vercel.app/assets/nancy-D_KPpY8c.jpg',
        liveUrl: 'https://nancy-cv.myfox.tech/',
        githubUrl: 'https://github.com/theTigerFox/nancy-cv',
    },
    {
        name: 'YT-Learn',
        description: 'Des jeux éducatifs à partir de vidéos YouTube et de PDF.',
        iconUrl: 'https://yt-learn-eight.vercel.app/assets/logo-CUh3ZhgP.png',
        liveUrl: 'https://yt-learn.myfox.tech/',
        githubUrl: 'https://github.com/Tiger-Foxx/yt-learn',
    },
    {
        name: 'QualityShoot',
        description: 'Agrandissement d’images et de vidéos sur ordinateur.',
        iconUrl: 'https://github.com/Tiger-Foxx/QualityShoot---frontend/raw/main/src/assets/logo.png',
        liveUrl: 'https://quality-shoot.myfox.tech/',
        githubUrl: 'https://github.com/Tiger-Foxx/QualityShoot---frontend',
    },
    {
        name: 'OpenPay',
        description: 'Un outil pour estimer les salaires dans la tech.',
        iconUrl: 'https://raw.githubusercontent.com/Tiger-Foxx/openpay/main/public/favicon.png',
        liveUrl: 'https://openpay.myfox.tech',
        githubUrl: 'https://github.com/Tiger-Foxx/openpay',
    },
    {
        name: 'Minou',
        description: 'Un compagnon virtuel intelligent pour le bureau.',
        iconUrl: 'https://github.com/Tiger-Foxx/minou/raw/main/assets/logo.png',
        liveUrl: 'https://minou.myfox.tech',
        githubUrl: 'https://github.com/Tiger-Foxx/minou',
    },
    {
        name: 'FoxySecurity',
        description: 'Système antivirus pour la plateforme Windows',
        iconUrl: 'https://foxy-security.vercel.app/favicon.png',
        liveUrl: 'https://foxy-security.vercel.app',
        githubUrl: 'https://github.com/Tiger-Foxx/Anti-Virus',
    },
    {
        name: 'FoxyBlueLight',
        description: 'Filtre de lumière bleue intelligent pour Windows.',
        iconUrl: 'https://github.com/Tiger-Foxx/BlueLightFox/raw/main/FoxyBlueLight/Resources/logo.png',
        liveUrl: 'https://foxy-blue-light.myfox.tech',
        githubUrl: 'https://github.com/Tiger-Foxx/BlueLightFox',
    },
    {
        name: 'Konan',
        description: 'Gestionnaire de presse papier persistant pour Windows.',
        iconUrl: 'https://github.com/Tiger-Foxx/Konan/raw/main/screens/fox.png',
        liveUrl: 'https://konan.myfox.tech/',
        githubUrl: 'https://github.com/Tiger-Foxx/Konan',
    },
];

export function OpenSourceTools() {
    const [expanded, setExpanded] = useState(false);
    const tools = expanded ? openSourceProductsData : openSourceProductsData.slice(0, 4);

    return (
        <section className="frame section-space">
            <div className="flex items-center flex-wrap justify-between gap-5 mb-10">
                <div>
                    <h2 className="display">Open source<span className="accent">.</span></h2>
                    <p className="aside-note">Le code est ouvert. Les issues aussi.</p>
                </div>
                <a className="text-link" href="https://github.com/Tiger-Foxx">Mon GitHub <ArrowUpRight size={18} /></a>
            </div>
            <div id="outils">
                {tools.map(tool => (
                    <div className="flex items-center gap-6 py-6" key={tool.name}>
                        <a className="flex-1 grid md:grid-cols-[1fr_2fr] items-center gap-2 group" href={tool.liveUrl}>
                            <h3 className="text-2xl lg:text-3xl tracking-tight font-semibold flex items-center gap-3">
                                <img
                                    src={tool.iconUrl}
                                    alt=""
                                    loading="lazy"
                                    className="w-8 h-8 rounded-lg object-contain shrink-0"
                                    onError={event => {
                                        event.currentTarget.style.display = 'none';
                                    }}
                                />
                                <span>{tool.name}</span>
                                <ArrowUpRight className="accent group-hover:-translate-y-1 transition-transform shrink-0" size={20} />
                            </h3>
                            <p className="opacity-75">{tool.description}</p>
                        </a>
                        <a href={tool.githubUrl} className="text-link p-2" aria-label={`Code de ${tool.name}`}><Github size={20} /></a>
                    </div>
                ))}
            </div>
            <button className="text-link mt-6 cursor-pointer" aria-expanded={expanded} aria-controls="outils" onClick={() => setExpanded(!expanded)}>
                {expanded ? 'Réduire la liste −' : 'Afficher tous les outils +'}
            </button>
        </section>
    );
}
