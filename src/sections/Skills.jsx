import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
    SiReact,
    SiPhp,
    SiLaravel,
    SiHtml5,
    SiCss3,
    SiNodedotjs,
    SiCoreldraw,
} from 'react-icons/si';

const Skills = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    const skills = [
        { name: 'PHP', icon: SiPhp, color: '#777BB4', category: 'Web Development' },
        { name: 'React', icon: SiReact, color: '#61DAFB', category: 'FE' },
        { name: 'Express Js', icon: SiNodedotjs, color: '#FFFFFF', category: 'Web Development' },
        { name: 'Laravel', icon: SiLaravel, color: '#FF2D20', category: 'Web Development' },
        { name: 'HTML', icon: SiHtml5, color: '#E34F26', category: 'FE' },
        { name: 'CSS', icon: SiCss3, color: '#1572B6', category: 'FE' },
        { name: 'Corel Draw', icon: SiCoreldraw, color: '#00891A', category: 'Desain Grafis' },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08,
            },
        },
    };

    const chipVariants = {
        hidden: { opacity: 0, scale: 0.8, y: 20 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: [0.23, 1, 0.32, 1],
            },
        },
    };

    return (
        <section id="skills" className="relative py-32 overflow-hidden">
            {/* Background Orbit Lines */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <motion.div
                    className="absolute w-[600px] h-[600px] rounded-full border border-white/5"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                />
                <motion.div
                    className="absolute w-[450px] h-[450px] rounded-full border border-cyan-500/10"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
                />
                <motion.div
                    className="absolute w-[300px] h-[300px] rounded-full border border-purple-500/10"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                />
            </div>

            <div className="container relative z-10">
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="text-cyan-400 text-sm font-medium tracking-wider uppercase">
                        Tech Stack
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-2">
                        Skills & <span className="neon-text">Technologies</span>
                    </h2>
                    <p className="text-white/50 mt-4 max-w-xl mx-auto">
                        A curated collection of technologies I work with to bring ideas to life
                    </p>
                </motion.div>

                {/* Skills Grid */}
                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto"
                >
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            variants={chipVariants}
                            whileHover={{
                                y: -12,
                                scale: 1.05,
                                transition: { type: 'spring', stiffness: 400, damping: 17 },
                            }}
                            className="skill-chip group"
                            style={{
                                '--skill-color': skill.color,
                            }}
                        >
                            <motion.div
                                animate={{
                                    rotate: [0, 10, -10, 0],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    delay: index * 0.2,
                                }}
                            >
                                <skill.icon
                                    className="text-xl transition-all duration-300 group-hover:scale-125"
                                    style={{ color: skill.color }}
                                />
                            </motion.div>
                            <span>{skill.name}</span>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Decorative Center Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 blur-3xl pointer-events-none" />
            </div>
        </section>
    );
};

export default Skills;
