import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import profile from '../data/profile.json';
import { getIcon } from '../utils/iconMap';

const About = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section id="about" className="relative overflow-hidden">
            {/* Background orb */}
            <div className="glow-orb w-[350px] h-[350px] top-20 -left-40 bg-[var(--accent-2)]" style={{ opacity: 0.04 }} />

            <div className="container relative z-10">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="grid lg:grid-cols-[280px_1fr] gap-12 items-start"
                >
                    {/* Photo with gradient ring */}
                    <div className="flex justify-center lg:justify-start">
                        <div className="relative">
                            {/* Gradient border */}
                            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] opacity-20 blur-sm" />
                            <div className="relative w-56 h-56 lg:w-64 lg:h-72 rounded-2xl overflow-hidden border-2 border-[var(--border-color)]">
                                <img
                                    src={profile.profileImage}
                                    alt={profile.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div>
                        <p className="section-label">{profile.about.label}</p>
                        <h2 className="mb-6">
                            {profile.about.headingTop}{' '}
                            <span className="gradient-text">{profile.about.headingBottom}</span>
                        </h2>

                        <div className="space-y-4 mb-8">
                            {profile.about.paragraphs.map((p, i) => (
                                <p key={i} className="leading-relaxed text-[var(--text-secondary)]">
                                    {p}
                                </p>
                            ))}
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-3">
                            {profile.stats.map((stat) => {
                                const Icon = getIcon(stat.icon);
                                return (
                                    <div key={stat.label} className="card text-center py-5 group">
                                        <Icon className="text-xl text-[var(--accent)] mx-auto mb-2 group-hover:scale-110 transition-transform" />
                                        <div className="text-2xl font-bold gradient-text">{stat.number}</div>
                                        <div className="text-xs text-[var(--text-muted)] mt-1">{stat.label}</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
