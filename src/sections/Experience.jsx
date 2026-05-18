import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiBriefcase } from 'react-icons/hi';

const Experience = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: [0.23, 1, 0.32, 1],
            },
        },
    };

    // TODO: Replace these placeholder entries with your actual work or organizational experience.
    const experienceItems = [
        {
            // TODO: replace with your role / company / years
            role: '[Your Role]',
            company: '[Company / Organization Name]',
            period: '20XX - Present',
            description:
                'Brief description of your responsibilities, achievements, or impact in this role.',
        },
        {
            // TODO: replace with your previous role / company / years
            role: '[Your Previous Role]',
            company: '[Company / Organization Name]',
            period: '20XX - 20XX',
            description:
                'Brief description of your contributions, technologies used, or projects delivered.',
        },
    ];

    return (
        <section id="experience" className="relative py-32 overflow-hidden" style={{ minHeight: 'auto' }}>
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />

            <div className="container relative z-10">
                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                >
                    {/* Section Title */}
                    <motion.div
                        variants={itemVariants}
                        className="section-title text-center mb-16"
                    >
                        <span className="text-cyan-400 text-sm font-medium tracking-wider uppercase">
                            Professional Journey
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold mt-2">
                            Work <span className="neon-text">Experience</span>
                        </h2>
                        <p className="text-white/50 mt-4 max-w-xl mx-auto">
                            Roles and contributions that have shaped how I build today.
                        </p>
                    </motion.div>

                    {/* Experience Cards */}
                    <div className="grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
                        {experienceItems.map((item) => (
                            <motion.div
                                key={item.role}
                                variants={itemVariants}
                                className="glass-card"
                                whileHover={{ y: -6 }}
                                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center shrink-0">
                                        <HiBriefcase className="text-2xl text-cyan-400" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-white text-lg">
                                            {item.role}
                                        </h3>
                                        <p className="text-white/70 mt-1">{item.company}</p>
                                        <p className="text-white/40 text-sm mt-1">{item.period}</p>
                                        <p className="text-white/60 mt-4 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Experience;
