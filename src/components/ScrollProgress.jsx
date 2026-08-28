import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgress = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 25,
        restDelta: 0.001,
    });

    return (
        <motion.div
            aria-hidden="true"
            style={{ scaleX, background: 'var(--accent)' }}
            className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60]"
        />
    );
};

export default ScrollProgress;
