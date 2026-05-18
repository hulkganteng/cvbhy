import { motion } from 'framer-motion';
import { FaGithub, FaFacebook, FaInstagram } from 'react-icons/fa';

const Footer = () => {
    const socialLinks = [
        { icon: FaGithub, href: 'https://github.com/hulkganteng', label: 'GitHub' },
        { icon: FaFacebook, href: 'https://facebook.com/Lukmanbopupa', label: 'Facebook' },
        { icon: FaInstagram, href: 'https://instagram.com/lukman_bhyta', label: 'Instagram' },
    ];

    return (
        <footer className="relative border-t border-white/10 py-10">
            <motion.div
                className="container px-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6 }}
            >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
                    {/* Brand */}
                    <div>
                        <span className="text-2xl font-bold">
                            <span className="neon-text">BHY_DEV</span>
                            <span className="text-white/80">.</span>
                        </span>
                        <p className="text-white/60 mt-2 text-sm">
                            Frontend Developer & Graphic Designer based in Gresik Regency.
                        </p>
                    </div>

                    {/* Socials */}
                    <div className="flex md:justify-end items-center gap-4">
                        {socialLinks.map((social) => (
                            <motion.a
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.label}
                                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white/60 hover:text-cyan-400 transition-colors"
                                whileHover={{ y: -4, scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                            >
                                <social.icon className="text-lg" />
                            </motion.a>
                        ))}
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 text-center text-sm text-white/40">
                    © {new Date().getFullYear()} Muhammad Lukman Al Khakim. All rights reserved.
                </div>
            </motion.div>
        </footer>
    );
};

export default Footer;
