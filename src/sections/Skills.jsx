import { motion, useInView } from 'framer-motion';
import { useMemo, useRef, useState } from 'react';
import skillsData from '../data/skills.json';
import { getIcon } from '../utils/iconMap';

const Skills = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = useMemo(() => ['All', ...skillsData.categories], []);

    const filteredSkills = useMemo(() => {
        if (activeCategory === 'All') return skillsData.items;
        return skillsData.items.filter((s) => s.category === activeCategory);
    }, [activeCategory]);

    return (
        <section id="skills" className="relative overflow-hidden">
            <div className="glow-orb w-[300px] h-[300px] top-1/2 right-0 bg-[var(--accent)]" style={{ opacity: 0.04 }} />

            <div className="container max-w-4xl mx-auto relative z-10">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    <p className="section-label">Tech Stack</p>
                    <h2 className="mb-3">Tools yang Saya <span className="gradient-text">Pakai</span></h2>
                    <p className="text-[var(--text-muted)] mb-8 max-w-md">
                        Teknologi yang saya gunakan sehari-hari untuk membangun web.
                    </p>

                    {/* Filter */}
                    <div className="flex flex-wrap gap-2 mb-8">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setActiveCategory(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                                    activeCategory === cat
                                        ? 'bg-[var(--accent)]/10 text-[var(--accent)] border-[var(--accent)]/40 shadow-[0_0_12px_var(--accent-glow)]'
                                        : 'text-[var(--text-muted)] border-[var(--border-color)] hover:border-[var(--border-hover)] hover:text-[var(--text-secondary)]'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
                    >
                        {filteredSkills.map((skill) => {
                            const Icon = getIcon(skill.icon);
                            return (
                                <div key={skill.name} className="skill-chip group">
                                    <Icon
                                        style={{ color: skill.color }}
                                        className="text-xl group-hover:scale-110 transition-transform"
                                    />
                                    <span className="text-sm">{skill.name}</span>
                                </div>
                            );
                        })}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
