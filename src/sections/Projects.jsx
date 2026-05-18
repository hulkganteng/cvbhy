import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { HiExternalLink, HiX } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const [selectedProject, setSelectedProject] = useState(null);

    const projects = [
        {
            id: 1,
            title: 'Smartcorn',
            description: 'A web application for monitoring corn crop health, featuring an AI-powered disease detection module.',
            image: '/Smartcorn.png',
            tags: ['React', 'AI', 'Tailwind'],
            liveUrl: 'https://github.com/hulkganteng/SmartcornFront.git',
            codeUrl: 'https://github.com/hulkganteng/SmartcornFront.git',
        },
        {
            id: 2,
            title: 'Website Pondok Pesantren Assyafiiyah',
            description: 'A modern informational website for Pondok Pesantren Assyafiiyah, presenting the institution profile, programs, and announcements.',
            image: '/Website Pondok.png',
            tags: ['React', 'CSS', 'Modern UI'],
            liveUrl: 'https://github.com/hulkganteng/webpondokfront.git',
            codeUrl: 'https://github.com/hulkganteng/webpondokfront.git',
        },
        {
            id: 3,
            title: 'Aplikasi Logistik keluar Masuk barang PTB',
            description: 'An internal web application for recording inbound and outbound truck shipments to support PTB operational logistics.',
            image: '/Aplikasi Logistik keluar Masuk Barang PTB.png',
            tags: ['Express JS', 'Node', 'Database'],
            liveUrl: 'https://github.com/hulkganteng/frontendlogptb.git',
            codeUrl: 'https://github.com/hulkganteng/frontendlogptb.git',
        },
        {
            id: 4,
            title: 'Aplikasi Rapor Digital Madin Assyafi\'iyah',
            description: 'A web-based digital report-card application that streamlines student grade administration for Madrasah Diniyah Assyafi\'iyah.',
            image: '/Aplikasi Rapor Digital.png',
            tags: ['PHP', 'Laravel', 'MySQL'],
            liveUrl: 'https://github.com/hulkganteng/E-Raport-MADIN.git',
            codeUrl: 'https://github.com/hulkganteng/E-Raport-MADIN.git',
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.23, 1, 0.32, 1],
            },
        },
    };

    return (
        <section id="projects" className="relative py-32 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />

            <div className="container relative z-10">
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-cyan-400 text-sm font-medium tracking-wider uppercase">
                        Portfolio
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-2">
                        Featured <span className="neon-text">Projects</span>
                    </h2>
                    <p className="text-white/50 mt-4 max-w-xl mx-auto">
                        A selection of my recent work showcasing creativity and technical expertise
                    </p>
                </motion.div>

                {/* Projects Grid */}
                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {projects.map((project) => (
                        <motion.div
                            key={project.id}
                            variants={cardVariants}
                            whileHover={{
                                y: -8,
                                scale: 1.03,
                                transition: { type: 'spring', stiffness: 400, damping: 17 },
                            }}
                            className="project-card group cursor-pointer"
                            onClick={() => setSelectedProject(project)}
                        >
                            {/* Cyan Border Glow */}
                            <div
                                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                                style={{
                                    boxShadow: '0 0 22px rgba(34, 211, 238, 0.18), inset 0 0 22px rgba(34, 211, 238, 0.05)',
                                }}
                            />

                            {/* Image */}
                            <div className="project-image">
                                <img src={project.image} alt={project.title} />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F14] via-transparent to-transparent" />
                            </div>

                            {/* Content */}
                            <div className="project-content">
                                <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-white/60 text-sm mb-4 line-clamp-2">
                                    {project.description}
                                </p>
                                <div className="project-tags">
                                    {project.tags.slice(0, 3).map((tag) => (
                                        <span key={tag} className="project-tag">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="inline-flex items-center gap-2 mt-4 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
                                >
                                    View on GitHub <HiExternalLink />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Project Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="glass-card max-w-2xl w-full max-h-[90vh] overflow-auto relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close Button */}
                            <button
                                className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center text-white/80 hover:text-white transition-colors"
                                onClick={() => setSelectedProject(null)}
                            >
                                <HiX className="text-xl" />
                            </button>

                            {/* Image */}
                            <div className="h-64 rounded-xl overflow-hidden mb-6">
                                <img
                                    src={selectedProject.image}
                                    alt={selectedProject.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Content */}
                            <h3 className="text-2xl font-bold mb-4 neon-text">
                                {selectedProject.title}
                            </h3>
                            <p className="text-white/70 mb-6">{selectedProject.description}</p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {selectedProject.tags.map((tag) => (
                                    <span key={tag} className="project-tag">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Buttons */}
                            <motion.a
                                href={selectedProject.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary w-full justify-center"
                                whileHover={{ y: -4 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <FaGithub />
                                View on GitHub
                            </motion.a>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
