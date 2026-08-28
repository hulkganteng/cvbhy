import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { HiArrowRight, HiDownload } from 'react-icons/hi';
import profile from '../data/profile.json';

const Hero = () => {
    return (
        <section
            id="hero"
            className="min-h-screen flex items-center justify-center relative overflow-hidden"
        >
            {/* Background orbs */}
            <div className="glow-orb w-[500px] h-[500px] -top-40 -right-40 bg-[var(--accent)]" style={{ opacity: 0.07 }} />
            <div className="glow-orb w-[400px] h-[400px] -bottom-32 -left-32 bg-[var(--accent-2)]" style={{ opacity: 0.05 }} />

            <div className="container text-center max-w-3xl mx-auto relative z-10">
                {/* Availability badge */}
                {profile.available && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] backdrop-blur-sm mb-8 text-sm text-[var(--text-secondary)]"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                        </span>
                        {profile.availabilityText}
                    </motion.div>
                )}

                {/* Greeting */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="text-[var(--text-muted)] text-lg mb-3"
                >
                    {profile.hero.greeting}
                </motion.p>

                {/* Name — big gradient */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="gradient-text mb-4"
                >
                    {profile.name}
                </motion.h1>

                {/* Tagline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45, duration: 0.6 }}
                    className="text-lg md:text-xl text-[var(--text-secondary)] mb-3 font-medium"
                >
                    {profile.tagline}
                </motion.p>


                {/* Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.75, duration: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-3"
                >
                    <Link to="projects" smooth duration={600} offset={-80} className="cursor-pointer">
                        <span className="btn-primary">
                            {profile.hero.primaryCtaLabel}
                            <HiArrowRight />
                        </span>
                    </Link>

                    <a href={profile.cvFile} download className="btn-secondary">
                        {profile.hero.secondaryCtaLabel}
                        <HiDownload />
                    </a>
                </motion.div>
            </div>

            {/* Bottom fade line */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/20 to-transparent" />
        </section>
    );
};

export default Hero;
