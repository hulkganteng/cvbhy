import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { HiMenu, HiX, HiLockClosed } from 'react-icons/hi';
import profile from '../data/profile.json';

const NAV_ITEMS = [
    { name: 'Home', to: 'hero' },
    { name: 'Tentang', to: 'about' },
    { name: 'Pendidikan', to: 'education' },
    { name: 'Pengalaman', to: 'experience' },
    { name: 'Skills', to: 'skills' },
    { name: 'Project', to: 'projects' },
    { name: 'Kontak', to: 'contact' },
];

const Navbar = ({ onOpenAdmin }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 80);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Desktop Floating Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 hidden md:flex justify-center pointer-events-none pt-4">
                <div
                    className={`pointer-events-auto flex items-center gap-1 px-2 py-2 rounded-full border transition-all duration-500 ${
                        isScrolled
                            ? 'bg-[var(--bg-primary)]/80 backdrop-blur-xl border-[var(--border-color)] shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
                            : 'bg-[var(--bg-primary)]/40 backdrop-blur-md border-transparent'
                    }`}
                >
                    {/* Logo */}
                    <Link
                        to="hero"
                        smooth
                        duration={600}
                        offset={-80}
                        className="flex items-center gap-2 cursor-pointer pl-3 pr-4 py-1.5 rounded-full hover:bg-white/[0.05] transition-colors"
                    >
                        <img
                            src={profile.logo}
                            alt={profile.shortName}
                            className="w-6 h-6 rounded-md object-contain"
                        />
                        <span className="text-sm font-bold gradient-text">
                            {profile.shortName}
                        </span>
                    </Link>

                    {/* Divider */}
                    <div className="w-px h-5 bg-[var(--border-color)]" />

                    {/* Nav Links */}
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.name}
                            to={item.to}
                            spy={true}
                            smooth={true}
                            offset={-80}
                            duration={600}
                            activeClass="nav-pill-active"
                            className="text-[13px] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer transition-all px-3 py-1.5 rounded-full hover:bg-white/[0.05]"
                        >
                            {item.name}
                        </Link>
                    ))}

                    {onOpenAdmin && (
                        <button
                            type="button"
                            onClick={onOpenAdmin}
                            className="text-[13px] text-[var(--text-muted)] hover:text-[var(--accent)] cursor-pointer transition-all px-2.5 py-1.5 rounded-full hover:bg-white/[0.05] flex items-center gap-1"
                            title="Admin Login"
                        >
                            <HiLockClosed className="text-xs" />
                        </button>
                    )}
                </div>
            </nav>

            {/* Mobile Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 md:hidden">
                <div className={`flex items-center justify-between px-5 transition-all duration-300 ${
                    isScrolled
                        ? 'py-3 bg-[var(--bg-primary)]/90 backdrop-blur-xl border-b border-[var(--border-color)]'
                        : 'py-4'
                }`}>
                    <Link
                        to="hero"
                        smooth
                        duration={600}
                        offset={-80}
                        className="flex items-center gap-2 cursor-pointer"
                    >
                        <img
                            src={profile.logo}
                            alt={profile.shortName}
                            className="w-7 h-7 rounded-md object-contain"
                        />
                        <span className="text-sm font-bold gradient-text">
                            {profile.shortName}
                        </span>
                    </Link>

                    <button
                        type="button"
                        aria-label={isMobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
                        aria-expanded={isMobileMenuOpen}
                        className="w-9 h-9 rounded-full border border-[var(--border-color)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <HiX /> : <HiMenu />}
                    </button>
                </div>

                {/* Mobile dropdown */}
                {isMobileMenuOpen && (
                    <div className="bg-[var(--bg-primary)]/95 backdrop-blur-xl border-b border-[var(--border-color)] px-5 pb-4">
                        <div className="flex flex-col gap-0.5">
                            {NAV_ITEMS.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.to}
                                    spy={true}
                                    smooth={true}
                                    offset={-80}
                                    duration={600}
                                    activeClass="nav-pill-active"
                                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer py-2.5 px-4 rounded-lg hover:bg-white/[0.04] transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            {onOpenAdmin && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsMobileMenuOpen(false);
                                        onOpenAdmin();
                                    }}
                                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer py-2.5 px-4 rounded-lg hover:bg-white/[0.04] transition-colors flex items-center gap-2 text-left"
                                >
                                    <HiLockClosed className="text-sm" />
                                    <span>Login Admin</span>
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </nav>
        </>
    );
};

export default Navbar;
