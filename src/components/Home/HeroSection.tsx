import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Pause, Play } from 'lucide-react';
import { useInView, useReducedMotion } from 'framer-motion';
import Lottie, { type LottieRefCurrentProps } from 'lottie-react';
import foxZen from '../../assets/lotties/fox-zen.json';
import tux from '../../assets/images/tux.png';
import { Signal } from './Signal';

export function HeroSection() {
    const stage = useRef<HTMLDivElement>(null);
    const fox = useRef<LottieRefCurrentProps>(null);
    const visible = useInView(stage);
    const reduced = useReducedMotion();
    const [playing, setPlaying] = useState<boolean | null>(null);
    const enabled = playing ?? !reduced;
    const animate = enabled && visible;

    useEffect(() => {
        if (animate) fox.current?.play();
        else fox.current?.pause();
    }, [animate]);

    return (
        <section className="hero frame">
            <div className="intro">
                <h1>
                    <span className="hello">Hey, moi c’est</span>
                    Arthur<span className="accent">.</span>{' '}
                    <span className="signature">aka Fox</span>
                </h1>
                <p>Ingénieur et doctorant‑chercheur en&nbsp;informatique&nbsp;
                    <span className="inline-flex items-center gap-1.5 align-middle">
                        <a href="https://commons.wikimedia.org/wiki/File:Tux.png" title="Tux, par Larry Ewing (lewing@isc.tamu.edu) avec GIMP">
                            <img src={tux} alt="Tux, mascotte de Linux" className="tux" />
                        </a>
                        <Link to="/about" title="Mon doctorat au LIX">
                            <img src="/logo-lIX.png" alt="LIX, École polytechnique" className="h-[1.65em] w-auto dark:bg-white dark:rounded-sm" />
                        </Link>
                    </span>
                </p>
                <div className="flex items-center gap-6 sm:gap-9">
                    <a className="action" href="#recherche">Mes travaux <ArrowDown size={18} /></a>
                    <Link to="/about" className="text-link">Qui suis-je ? <ArrowUpRight size={18} /></Link>
                </div>
            </div>
            <div className="fox-stage" ref={stage} aria-hidden="true">
                <Signal animate={animate} />
                <Lottie lottieRef={fox} animationData={foxZen} autoplay={false} className="zen" />
            </div>
            <div className="hero-base">
                <a href="https://github.com/Tiger-Foxx" className="text-link"><Github size={18} /> GitHub</a>
                <a href="https://www.linkedin.com/in/arthur-pascal-montgomery-donfack-48b4a2311/" className="text-link"><Linkedin size={18} /> LinkedIn</a>
                <span className="h-px bg-current opacity-15 flex-1" />
                <button onClick={() => setPlaying(!enabled)} className="text-link cursor-pointer py-3"
                    aria-label={enabled ? 'Mettre les animations en pause' : 'Relancer les animations'}>
                    {enabled ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
                    <span className="hidden sm:inline">Fox is different</span>
                </button>
            </div>
        </section>
    );
}
