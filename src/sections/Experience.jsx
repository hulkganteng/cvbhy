import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiCalendar, HiLocationMarker, HiBriefcase } from 'react-icons/hi';
import experience from '../data/experience.json';

const Experience = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    if (!experience || experience.length === 0) return null;

    return (
        <section id="experience" className="relative overflow-hidden">
            <div className="container max-w-3xl mx-auto relative z-10">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    <p className="section-label">Pengalaman</p>
                    <h2 className="mb-10">Pengalaman <span className="gradient-text">Magang</span></h2>

                    <div className="space-y-5">
                        {experience.map((item) => (
                            <div key={item.id} className="card group">
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--accent)]/20 to-[var(--accent-2)]/20 flex items-center justify-center shrink-0 mt-0.5">
                                            <HiBriefcase className="text-[var(--accent)]" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold">{item.role}</h3>
                                            <p className="text-[var(--accent)] text-sm font-medium">{item.company}</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap gap-3 text-xs text-[var(--text-muted)]">
                                        <span className="inline-flex items-center gap-1">
                                            <HiCalendar /> {item.startDate} — {item.endDate}
                                        </span>
                                        {item.location && (
                                            <span className="inline-flex items-center gap-1">
                                                <HiLocationMarker /> {item.location}
                                            </span>
                                        )}
                                        {item.type && (
                                            <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/20 text-xs font-medium">
                                                {item.type}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {item.description && (
                                    <p className="text-sm text-[var(--text-secondary)] mb-4">{item.description}</p>
                                )}

                                {item.achievements?.length > 0 && (
                                    <ul className="space-y-2 mb-4">
                                        {item.achievements.map((a, i) => (
                                            <li key={i} className="flex gap-2.5 text-sm text-[var(--text-secondary)]">
                                                <span className="text-[var(--accent)] mt-1 text-xs">▹</span>
                                                <span>{a}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {item.tech?.length > 0 && (
                                    <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border-color)]">
                                        {item.tech.map((t) => (
                                            <span key={t} className="project-tag">{t}</span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Experience;
