import { useEffect, useState } from 'react';
import { HiArrowUp } from 'react-icons/hi';
import { animateScroll } from 'react-scroll';

const BackToTop = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 600);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    if (!visible) return null;

    return (
        <button
            type="button"
            aria-label="Kembali ke atas"
            onClick={() => animateScroll.scrollToTop({ duration: 600, smooth: true })}
            className="fixed bottom-6 right-6 z-50 w-10 h-10 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
        >
            <HiArrowUp />
        </button>
    );
};

export default BackToTop;
