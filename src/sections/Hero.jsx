import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { HiArrowRight, HiDownload } from 'react-icons/hi';
import FloatingParticles from '../components/FloatingParticles';

const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start start', 'end start'],
    });

    const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: [0.23, 1, 0.32, 1],
            },
        },
    };

    return (
        <section
            ref={ref}
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Background Gradient */}
            <motion.div
                className="absolute inset-0"
                style={{
                    background: `
            radial-gradient(ellipse 80% 50% at 50% -20%, rgba(34, 211, 238, 0.12) 0%, transparent 50%),
            radial-gradient(ellipse 60% 40% at 80% 60%, rgba(56, 189, 248, 0.08) 0%, transparent 50%),
            #0A0F14
          `,
                }}
            />

            {/* Floating Particles */}
            <FloatingParticles count={20} />

            {/* Parallax Background Layer */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{ y, opacity }}
            >
                <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-sky-500/5 blur-3xl" />
            </motion.div>

            {/* Content */}
            <motion.div
                className="container relative z-10"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                style={{ scale, opacity }}
            >
                {/* Floating Name Card */}
                <motion.div
                    className="max-w-4xl mx-auto text-center"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                >
                    {/* Tag */}
                    <motion.div
                        variants={itemVariants}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
                    >
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        <span className="text-sm text-white/70">Available for new projects</span>
                    </motion.div>

                    {/* Main Title */}
                    <motion.div variants={itemVariants} className="mb-6">
                        <p className="text-sm md:text-base uppercase tracking-[0.3em] text-white/50 mb-3">
                            Hello, I'm
                        </p>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                            <span className="neon-text">Muhammad Lukman Al Khakim</span>
                        </h1>
                    </motion.div>

                    {/* Tagline */}
                    <motion.p
                        variants={itemVariants}
                        className="text-xl md:text-2xl lg:text-3xl text-white/60 mb-4 font-light"
                    >
                        Frontend Developer & Graphic Designer
                    </motion.p>

                    {/* Subtitle */}
                    <motion.p
                        variants={itemVariants}
                        className="text-lg text-white/40 mb-12 max-w-2xl mx-auto"
                    >
                        Building modern, responsive web experiences with React, Laravel, and clean visual design.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <ScrollLink
                            to="projects"
                            smooth
                            duration={800}
                            offset={-80}
                            className="btn-primary cursor-pointer"
                        >
                            View Projects
                            <HiArrowRight className="text-lg" />
                        </ScrollLink>

                        {/* TODO: place your CV at public/cv.pdf so this download works. */}
                        <a href="/cv.pdf" download className="btn-secondary">
                            Download CV
                            <HiDownload className="text-lg" />
                        </a>
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
                    <motion.div
                        className="w-1.5 h-1.5 rounded-full bg-cyan-400"
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
