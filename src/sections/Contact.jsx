import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { HiMail, HiLocationMarker, HiPhone, HiPaperAirplane } from 'react-icons/hi';
import { FaGithub, FaFacebook, FaInstagram } from 'react-icons/fa';

const Contact = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const subject = `Portfolio contact from ${formData.name}`;
        const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
        const mailtoUrl = `mailto:bopupalukman@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        window.location.href = mailtoUrl;

        // Keep the loading-dots UI visible briefly while the mail client opens, then reset.
        setTimeout(() => {
            setFormData({ name: '', email: '', message: '' });
            setIsSubmitting(false);
        }, 600);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const contactInfo = [
        { icon: HiMail, label: 'Email', value: 'bopupalukman@gmail.com', href: 'mailto:bopupalukman@gmail.com' },
        { icon: HiLocationMarker, label: 'Location', value: 'Gresik Regency' },
        { icon: HiPhone, label: 'Phone', value: '085784166540', href: 'tel:085784166540' },
    ];

    const socialLinks = [
        { icon: FaFacebook, href: 'https://facebook.com/Lukmanbopupa', label: 'Facebook' },
        { icon: FaInstagram, href: 'https://instagram.com/lukman_bhyta', label: 'Instagram' },
        { icon: FaGithub, href: 'https://github.com/hulkganteng', label: 'GitHub' },
    ];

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

    return (
        <section id="contact" className="relative py-32 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-t from-purple-500/5 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

            <div className="container relative z-10">
                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                >
                    {/* Section Title */}
                    <motion.div
                        variants={itemVariants}
                        className="text-center mb-16"
                    >
                        <span className="text-cyan-400 text-sm font-medium tracking-wider uppercase">
                            Get In Touch
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold mt-2">
                            Let's <span className="neon-text">Connect</span>
                        </h2>
                        <p className="text-white/50 mt-4 max-w-xl mx-auto">
                            Have a project in mind or just want to chat? I'd love to hear from you.
                        </p>
                    </motion.div>

                    <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
                        {/* Contact Info */}
                        <motion.div variants={itemVariants} className="space-y-8">
                            {/* Info Cards */}
                            <div className="space-y-4">
                                {contactInfo.map((info) => (
                                    info.href ? (
                                        <motion.a
                                            key={info.label}
                                            href={info.href}
                                            className="glass-card flex items-center gap-4 py-4"
                                            whileHover={{ y: -4, x: 4 }}
                                            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                                        >
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
                                                <info.icon className="text-xl text-cyan-400" />
                                            </div>
                                            <div>
                                                <p className="text-white/50 text-sm">{info.label}</p>
                                                <p className="text-white font-medium">{info.value}</p>
                                            </div>
                                        </motion.a>
                                    ) : (
                                        <motion.div
                                            key={info.label}
                                            className="glass-card flex items-center gap-4 py-4"
                                            whileHover={{ y: -4, x: 4 }}
                                            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                                        >
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
                                                <info.icon className="text-xl text-cyan-400" />
                                            </div>
                                            <div>
                                                <p className="text-white/50 text-sm">{info.label}</p>
                                                <p className="text-white font-medium">{info.value}</p>
                                            </div>
                                        </motion.div>
                                    )
                                ))}
                            </div>

                            {/* Social Links */}
                            <div>
                                <p className="text-white/50 text-sm mb-4">Find me on</p>
                                <div className="flex gap-4">
                                    {socialLinks.map((social) => (
                                        <motion.a
                                            key={social.label}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={social.label}
                                            className="w-12 h-12 rounded-xl glass flex items-center justify-center text-white/60 hover:text-cyan-400 transition-colors"
                                            whileHover={{ y: -8, scale: 1.1 }}
                                            whileTap={{ scale: 0.95 }}
                                            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                                        >
                                            <social.icon className="text-xl" />
                                        </motion.a>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Contact Form */}
                        <motion.form
                            variants={itemVariants}
                            onSubmit={handleSubmit}
                            className="glass-card space-y-6"
                        >
                            <div>
                                <label className="block text-white/60 text-sm mb-2">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="input-field"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label className="block text-white/60 text-sm mb-2">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="input-field"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div>
                                <label className="block text-white/60 text-sm mb-2">Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    className="input-field resize-none"
                                    placeholder="Your message..."
                                />
                            </div>

                            <motion.button
                                type="submit"
                                className="btn-primary w-full justify-center"
                                whileHover={{ y: -8 }}
                                whileTap={{ scale: 0.98 }}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <div className="loading-dots">
                                        <div className="loading-dot" style={{ width: 8, height: 8 }} />
                                        <div className="loading-dot" style={{ width: 8, height: 8 }} />
                                        <div className="loading-dot" style={{ width: 8, height: 8 }} />
                                    </div>
                                ) : (
                                    <>
                                        Send Message
                                        <HiPaperAirplane className="text-lg rotate-90" />
                                    </>
                                )}
                            </motion.button>

                            <p className="text-white/40 text-xs text-center">
                                This opens your default mail app. If nothing happens, email me directly at{' '}
                                <a href="mailto:bopupalukman@gmail.com" className="text-cyan-400 hover:text-cyan-300">
                                    bopupalukman@gmail.com
                                </a>.
                            </p>
                        </motion.form>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
