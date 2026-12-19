import React, { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig, motion } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { trackingService } from './services/tracking';


// Composants partagés
import { ScrollFox } from './components/layout/ScrollFox';
import { CustomCursor } from './components/layout/CustomCursor';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ProtectedRoute } from './components/ProtectedRoute';

// Contexte d'authentification et Viewer d'Image
import { AuthProvider } from './context/AuthContext';
import { ImageViewerProvider } from './context/ImageViewerContext';

// Pages publiques
import { HomePage } from './pages/HomePage';
import { ErrorPage } from './pages/ErrorPage';

const ArticleV2Page = lazy(() => import('./pages/ArticleV2Page').then(module => ({ default: module.ArticleV2Page })));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage').then(module => ({ default: module.BlogPostPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(module => ({ default: module.ContactPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then(module => ({ default: module.AboutPage })));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then(module => ({ default: module.ProjectsPage })));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage').then(module => ({ default: module.ProjectDetailPage })));
const BlogPage = lazy(() => import('./pages/BlogPage').then(module => ({ default: module.BlogPage })));
const LoginPage = lazy(() => import('./pages/LoginPage').then(module => ({ default: module.LoginPage })));
const AdminNewsletterPage = lazy(() => import('./pages/AdminNewsletterPage'));

const App: React.FC = () => {
    const location = useLocation();

    // Réinitialiser la position de défilement lors des changements de page
    useEffect(() => {
        if (!location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
    }, [location.pathname, location.hash]);

    // Tracking des visiteurs
    useEffect(() => {
        trackingService.notifyNewVisitor();
    }, []);

    return (
        <>
            <AuthProvider>
                <ImageViewerProvider>
                    <div className="min-h-screen flex flex-col bg-white dark:bg-black text-black dark:text-white">
                        <Header />
                        <ScrollFox />
                        <CustomCursor />

                        <MotionConfig reducedMotion="user">
                            <motion.div
                                key={location.pathname}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                                className="flex-grow"
                            >
                                <Suspense fallback={<div role="status" className="min-h-screen grid place-items-center">Chargement…</div>}>
                                    <Routes location={location}>
                                        {/* Routes publiques */}
                                        <Route path="/" element={<HomePage />} />
                                        <Route path="/projects" element={<ProjectsPage />} />
                                        <Route path="/projects/:id" element={<ProjectDetailPage />} />
                                        <Route path="/about" element={<AboutPage />} />
                                        <Route path="/blog" element={<BlogPage />} />
                                        <Route path="/blog/:slug" element={<BlogPostPage />} />
                                        <Route path="/article/:slug" element={<ArticleV2Page />} />
                                        <Route path="/contact" element={<ContactPage />} />
                                        <Route path="/login" element={<LoginPage />} />

                                        {/* Routes protégées (administration) */}
                                        <Route path="/admin/newsletter" element={
                                            <ProtectedRoute>
                                                <AdminNewsletterPage />
                                            </ProtectedRoute>
                                        } />

                                        {/* Route 404 */}
                                        <Route path="*" element={<ErrorPage />} />
                                    </Routes>
                                </Suspense>
                            </motion.div>
                        </MotionConfig>

                        <Footer />
                    </div>
                </ImageViewerProvider>
            </AuthProvider>
            <Analytics />
        </>

    );
};

export default App;