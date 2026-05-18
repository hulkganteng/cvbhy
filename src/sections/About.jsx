import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiCode, HiLightningBolt, HiSparkles } from 'react-icons/hi';

const About = () => {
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

    const focusAreas = [
        {
            icon: HiCode,
            title: 'Frontend Development',
            desc: 'Building responsive UIs with React, Tailwind, and modern web tooling.',
        },
        {
            icon: HiLightningBolt,
            title: 'Backend Development',
            desc: 'Crafting reliable APIs and services with PHP, Laravel, and Node.js (Express).',
        },
        {
            icon: HiSparkles,
            title: 'Graphic Design',
            desc: 'Designing clean visual identities and assets with CorelDRAW.',
        },
    ];

    return (
        <section id="about" className="relative py-32 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent" />

            <div className="container">
                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    className="grid lg:grid-cols-2 gap-16 items-center"
                >
                    {/* Profile Image with Holographic Effect */}
                    <motion.div
                        variants={itemVariants}
                        className="relative flex justify-center"
                    >
                        <motion.div
                            className="relative"
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                        >
                            {/* Outer Glow */}
                            <div className="absolute inset-0 rounded-full bg-cyan-500/30 blur-2xl opacity-50" />

                            {/* Holographic Border */}
                            <div className="holographic relative z-10">
                                <div
                                    className="w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden"
                                    style={{
                                        background: 'var(--space-gray)',
                                    }}
                                >
                                    <img src="/profile.png" alt="Muhammad Lukman Al Khakim" className="w-full h-full object-cover" />
                                </div>
                            </div>

                            {/* Floating Orbit Elements */}
                            <motion.div
                                className="absolute -top-4 -right-4 w-16 h-16 glass rounded-2xl flex items-center justify-center"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                            >
                                <HiCode className="text-2xl text-cyan-400" />
                            </motion.div>

                            <motion.div
                                className="absolute -bottom-4 -left-4 w-14 h-14 glass rounded-2xl flex items-center justify-center"
                                animate={{ rotate: -360 }}
                                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                            >
                                <HiSparkles className="text-xl text-cyan-400/70" />
                            </motion.div>
                        </motion.div>
                    </motion.div>

                    {/* Content */}
                    <motion.div variants={itemVariants} className="space-y-8">
                        <div className="section-title text-left">
                            <motion.span
                                className="text-cyan-400 text-sm font-medium tracking-wider uppercase"
                                variants={itemVariants}
                            >
                                About Me
                            </motion.span>
                            <motion.h2
                                className="text-4xl md:text-5xl font-bold mt-2"
                                variants={itemVariants}
                            >
                                Crafting Digital <br />
                                <span className="neon-text">Experiences</span>
                            </motion.h2>
                        </div>

                        <motion.div
                            variants={itemVariants}
                            className="glass-card"
                        >
                            <p className="text-white/70 text-lg leading-relaxed mb-6">
                                I am a Web Developer with a strong focus on frontend engineering, building modern, responsive interfaces with a user-centered approach. I enjoy turning ideas into functional, well-crafted experiences.
                            </p>
                            <p className="text-white/60 leading-relaxed mb-6">
                                I work primarily with React on the frontend and Node.js or PHP/Laravel on the backend, delivering web solutions that are scalable, maintainable, and production-ready. Every line of code is written with intent: to produce work that is real and impactful.
                            </p>
                            <p className="text-white/60 italic leading-relaxed">
                                BHY_Dev reflects my commitment to crafting digital products that not only look good, but also perform reliably.
                            </p>
                        </motion.div>

                        {/* Focus Areas */}
                        <motion.div
                            variants={itemVariants}
                            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                        >
                            {focusAreas.map((area) => (
                                <motion.div
                                    key={area.title}
                                    className="glass-card"
                                    whileHover={{ y: -4, scale: 1.01 }}
                                    transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                                >
                                    <area.icon className="text-2xl text-cyan-400 mb-3" />
                                    <h3 className="font-semibold text-white mb-2">{area.title}</h3>
                                    <p className="text-white/60 text-sm">{area.desc}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
