import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import { HiExternalLink, HiCode, HiX, HiLockClosed } from 'react-icons/hi';
import initialProjects from '../data/projects.json';
import { fetchProjectsFromFirestore } from '../utils/firebase';

const Projects = ({ onOpenAdmin }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });
    const [selectedProject, setSelectedProject] = useState(null);
    const [projectList, setProjectList] = useState(initialProjects);

    const loadProjects = useCallback(async () => {
        const firestoreData = await fetchProjectsFromFirestore();
        if (firestoreData && firestoreData.length > 0) {
            setProjectList(firestoreData);
        }
    }, []);

    useEffect(() => {
        loadProjects();
    }, [loadProjects]);

    useEffect(() => {
        if (selectedProject) {
            const original = document.body.style.overflow;
            document.body.style.overflow = 'hidden';
            return () => { document.body.style.overflow = original; };
        }
    }, [selectedProject]);

    useEffect(() => {
        if (!selectedProject) return;
        const onKey = (e) => e.key === 'Escape' && setSelectedProject(null);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [selectedProject]);

    return (
        <section id="projects" className="relative overflow-hidden">
            <div className="glow-orb w-[400px] h-[400px] -bottom-32 left-1/2 -translate-x-1/2 bg-[var(--accent)]" style={{ opacity: 0.05 }} />

            <div className="container relative z-10">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    <div className="flex items-center justify-between">
                        <p className="section-label">Portfolio</p>
                        {onOpenAdmin && (
                            <button
                                onClick={onOpenAdmin}
                                className="text-xs px-2.5 py-1 rounded-lg border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors flex items-center gap-1.5"
                                title="Kelola Project (Admin)"
                            >
                                <HiLockClosed className="text-xs" />
                                <span>Admin</span>
                            </button>
                        )}
                    </div>
                    <h2 className="mb-3">Project yang Sudah <span className="gradient-text">Dikerjakan</span></h2>
                    <p className="text-[var(--text-muted)] mb-10 max-w-lg">
                        Beberapa project nyata yang pernah saya kerjakan. Klik untuk lihat detail.
                    </p>

                    <div className="grid md:grid-cols-2 gap-5">
                        {projectList.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="project-card cursor-pointer group"
                                onClick={() => setSelectedProject(project)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setSelectedProject(project);
                                    }
                                }}
                            >
                                <div className="project-image">
                                    <img src={project.image} alt={project.title} loading="lazy" />
                                    {project.year && (
                                        <span className="absolute top-3 right-3 text-xs px-2.5 py-1 rounded-full bg-[var(--bg-primary)]/80 backdrop-blur-sm text-[var(--text-secondary)] border border-[var(--border-color)] z-10">
                                            {project.year}
                                        </span>
                                    )}
                                </div>

                                <div className="project-content">
                                    <h3 className="text-base font-semibold mb-1.5 group-hover:text-[var(--accent)] transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-[var(--text-muted)] text-sm mb-3 line-clamp-2">
                                        {project.shortDescription}
                                    </p>
                                    <div className="project-tags">
                                        {project.tags.map((tag) => (
                                            <span key={tag} className="project-tag">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                        onClick={() => setSelectedProject(null)}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="project-title"
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className="card max-w-2xl w-full max-h-[90vh] overflow-auto relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                type="button"
                                aria-label="Tutup detail project"
                                className="absolute top-4 right-4 w-9 h-9 rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors z-10"
                                onClick={() => setSelectedProject(null)}
                            >
                                <HiX />
                            </button>

                            <div className="h-56 rounded-xl overflow-hidden mb-5 -mx-1.5 -mt-1.5">
                                <img
                                    src={selectedProject.image}
                                    alt={selectedProject.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <h3 id="project-title" className="text-xl font-bold mb-1">
                                {selectedProject.title}
                            </h3>

                            {(selectedProject.role || selectedProject.year) && (
                                <p className="text-[var(--text-muted)] text-sm mb-4">
                                    {selectedProject.role}
                                    {selectedProject.role && selectedProject.year && ' · '}
                                    {selectedProject.year}
                                </p>
                            )}

                            <p className="text-[var(--text-secondary)] mb-5 leading-relaxed">
                                {selectedProject.fullDescription || selectedProject.shortDescription}
                            </p>

                            {selectedProject.techStack?.length > 0 && (
                                <div className="mb-5">
                                    <p className="text-[var(--text-muted)] text-xs uppercase tracking-wider mb-2 font-medium">
                                        Tech Stack
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedProject.techStack.map((t) => (
                                            <span key={t} className="project-tag">{t}</span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="flex gap-3">
                                {selectedProject.codeUrl && (
                                    <a
                                        href={selectedProject.codeUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-primary"
                                    >
                                        <HiCode />
                                        Lihat Kode
                                    </a>
                                )}
                                {selectedProject.liveUrl && (
                                    <a
                                        href={selectedProject.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-secondary"
                                    >
                                        <HiExternalLink />
                                        Live Demo
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
