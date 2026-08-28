import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import education from '../data/education.json';

const Education = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    if (!education || education.length === 0) return null;

    return (
        <section id="education" className="relative overflow-hidden">
            <div className="glow-orb w-[300px] h-[300px] top-1/3 -left-32 bg-[var(--accent-2)]" style={{ opacity: 0.04 }} />

            <div className="container max-w-3xl mx-auto relative z-10">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    <p className="section-label">Pendidikan</p>
                    <h2 className="mb-12">Riwayat <span className="gradient-text">Pendidikan</span></h2>

                    {/* Timeline */}
                    <div className="relative">
                        {/* Vertical line - mobile: left side, desktop: center */}
                        <div className="absolute left-[18px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-[var(--accent)]/40 via-[var(--accent-2)]/30 to-transparent" />

                        <div className="space-y-8 md:space-y-10">
                            {education.map((item, index) => {
                                const isLeft = index % 2 === 0;
                                return (
                                    <motion.div
                                        key={item.id}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                                        transition={{ duration: 0.5, delay: index * 0.12 }}
                                        className="relative"
                                    >
                                        {/* Dot on timeline */}
                                        <div className="absolute left-[14px] md:left-1/2 md:-translate-x-1/2 top-5 w-[10px] h-[10px] rounded-full bg-[var(--accent)] ring-[3px] ring-[var(--bg-primary)] z-10" />

                                        {/* Mobile layout: single column with left padding */}
                                        {/* Desktop layout: alternating left/right */}
                                        <div className={`pl-10 md:pl-0 md:flex md:items-start ${
                                            isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                                        }`}>
                                            {/* Card */}
                                            <div className={`md:w-[calc(50%-1.5rem)] ${
                                                isLeft ? 'md:pr-0' : 'md:pl-0'
                                            }`}>
                                                <div className="card flex items-center gap-3 sm:gap-4 py-3 px-4 sm:py-4 sm:px-5">
                                                    {/* Logo */}
                                                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden border border-[var(--border-color)] bg-white shrink-0 flex items-center justify-center">
                                                        <img
                                                            src={item.logo}
                                                            alt={item.institution}
                                                            className="w-full h-full object-contain p-1"
                                                        />
                                                    </div>

                                                    {/* Info */}
                                                    <div className="min-w-0 flex-1">
                                                        <p className="text-[10px] sm:text-xs text-[var(--accent)] font-semibold uppercase tracking-wider">
                                                            {item.level}
                                                        </p>
                                                        <h3 className="text-sm sm:text-base font-semibold leading-tight">
                                                            {item.institution}
                                                        </h3>
                                                        <p className="text-[11px] sm:text-xs text-[var(--text-muted)] mt-0.5">
                                                            {item.startDate} — {item.endDate}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Empty space for opposite side (desktop only) */}
                                            <div className="hidden md:block md:w-[calc(50%-1.5rem)]" />
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Education;
