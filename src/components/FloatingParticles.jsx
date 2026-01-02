import { motion } from 'framer-motion';
import { useMemo } from 'react';

const FloatingParticles = ({ count = 30 }) => {
    const particles = useMemo(() => {
        return Array.from({ length: count }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 6 + 2,
            duration: Math.random() * 10 + 10,
            delay: Math.random() * 5,
            color: ['cyan', 'purple', 'pink'][Math.floor(Math.random() * 3)],
        }));
    }, [count]);

    const colorMap = {
        cyan: 'rgba(0, 229, 255, 0.4)',
        purple: 'rgba(168, 85, 247, 0.4)',
        pink: 'rgba(236, 72, 153, 0.4)',
    };

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    className="absolute rounded-full"
                    style={{
                        left: `${particle.x}%`,
                        top: `${particle.y}%`,
                        width: particle.size,
                        height: particle.size,
                        background: `radial-gradient(circle, ${colorMap[particle.color]} 0%, transparent 70%)`,
                        boxShadow: `0 0 ${particle.size * 2}px ${colorMap[particle.color]}`,
                    }}
                    animate={{
                        x: [0, 30, -20, 10, 0],
                        y: [0, -30, 10, -20, 0],
                        opacity: [0.3, 0.6, 0.4, 0.7, 0.3],
                        scale: [1, 1.2, 0.9, 1.1, 1],
                    }}
                    transition={{
                        duration: particle.duration,
                        repeat: Infinity,
                        delay: particle.delay,
                        ease: 'easeInOut',
                    }}
                />
            ))}
        </div>
    );
};

export default FloatingParticles;
