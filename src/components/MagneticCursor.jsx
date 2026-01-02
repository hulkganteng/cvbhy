import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

const MagneticCursor = () => {
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 400 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        // Check if device supports hover (not touch device)
        const hasHover = window.matchMedia('(hover: hover)').matches;
        if (!hasHover) return;

        setIsVisible(true);

        const moveCursor = (e) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        const handleMouseEnter = (e) => {
            if (e.target.closest('a, button, .cursor-pointer, .skill-chip, .project-card, .btn-primary, .btn-secondary, input, textarea')) {
                setIsHovering(true);
            }
        };

        const handleMouseLeave = () => {
            setIsHovering(false);
        };

        window.addEventListener('mousemove', moveCursor);
        document.addEventListener('mouseover', handleMouseEnter);
        document.addEventListener('mouseout', handleMouseLeave);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            document.removeEventListener('mouseover', handleMouseEnter);
            document.removeEventListener('mouseout', handleMouseLeave);
        };
    }, [cursorX, cursorY]);

    if (!isVisible) return null;

    return (
        <>
            {/* Main cursor dot */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
                style={{
                    x: cursorXSpring,
                    y: cursorYSpring,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            >
                <motion.div
                    animate={{
                        width: isHovering ? 60 : 12,
                        height: isHovering ? 60 : 12,
                        opacity: isHovering ? 0.5 : 1,
                    }}
                    transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                    className="rounded-full"
                    style={{
                        background: isHovering
                            ? 'radial-gradient(circle, rgba(0, 229, 255, 0.6) 0%, transparent 70%)'
                            : '#00E5FF',
                        boxShadow: isHovering
                            ? '0 0 40px rgba(0, 229, 255, 0.5)'
                            : '0 0 20px rgba(0, 229, 255, 0.8)',
                    }}
                />
            </motion.div>

            {/* Trailing glow */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9998]"
                style={{
                    x: cursorXSpring,
                    y: cursorYSpring,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            >
                <motion.div
                    animate={{
                        width: isHovering ? 100 : 40,
                        height: isHovering ? 100 : 40,
                        opacity: isHovering ? 0.3 : 0.15,
                    }}
                    transition={{ type: 'spring', damping: 30, stiffness: 200 }}
                    className="rounded-full"
                    style={{
                        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.4) 0%, transparent 70%)',
                        filter: 'blur(10px)',
                    }}
                />
            </motion.div>
        </>
    );
};

export default MagneticCursor;
