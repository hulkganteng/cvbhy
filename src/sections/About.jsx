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

    const stats = [
        { number: '5+', label: 'Years Experience', icon: HiLightningBolt },
        { number: '50+', label: 'Projects Completed', icon: HiCode },
        { number: '30+', label: 'Happy Clients', icon: HiSparkles },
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
                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 blur-2xl opacity-30" />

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
                                <HiSparkles className="text-xl text-purple-400" />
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
                                Saya adalah Web Developer dengan fokus pada Frontend Development, membangun antarmuka web yang modern, responsif, dan berorientasi pada pengalaman pengguna. Saya terbiasa mengolah ide menjadi tampilan yang fungsional dan menarik.
                            </p>
                            <p className="text-white/60 leading-relaxed mb-6">
                                Dengan React sebagai fondasi frontend dan Node.js untuk mendukung kebutuhan backend, saya berfokus pada pengembangan solusi web yang efektif, scalable, dan siap digunakan di dunia nyata. Setiap baris kode saya tulis dengan tujuan yang jelas: hasil yang nyata dan berdampak.
                            </p>
                            <p className="text-white/60 italic leading-relaxed">
                                BHY_Dev adalah representasi dari komitmen saya dalam menciptakan produk digital yang tidak hanya terlihat baik, tetapi juga bekerja dengan optimal.
                            </p>
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            variants={itemVariants}
                            className="grid grid-cols-3 gap-4"
                        >
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    className="glass-card text-center py-6"
                                    whileHover={{ y: -8, scale: 1.02 }}
                                    transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                                >
                                    <stat.icon className="text-2xl text-cyan-400 mx-auto mb-2" />
                                    <div className="text-3xl font-bold neon-text">{stat.number}</div>
                                    <div className="text-xs text-white/50 mt-1">{stat.label}</div>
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
