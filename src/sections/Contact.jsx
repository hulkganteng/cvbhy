import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { HiMail, HiLocationMarker, HiPhone, HiPaperAirplane, HiCheckCircle, HiExclamationCircle } from 'react-icons/hi';
import profile from '../data/profile.json';
import { getIcon } from '../utils/iconMap';

const Contact = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState({ type: null, message: '' });
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const contactInfo = [
        { icon: HiMail, label: 'Email', value: profile.contact.email, href: `mailto:${profile.contact.email}` },
        { icon: HiLocationMarker, label: 'Lokasi', value: profile.contact.location },
        { icon: HiPhone, label: 'Telepon', value: profile.contact.phone, href: `tel:${profile.contact.phone}` },
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: null, message: '' });

        if (formData.message.trim().length < 10) {
            setStatus({ type: 'error', message: 'Pesan terlalu singkat (minimal 10 karakter).' });
            return;
        }

        setIsSubmitting(true);

        const endpoint = profile.contact.formProvider?.endpoint;
        const isFormspree = profile.contact.formProvider?.type === 'formspree';

        try {
            if (isFormspree && endpoint && !endpoint.includes('your-id-here')) {
                const res = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                    body: JSON.stringify(formData),
                });
                if (!res.ok) throw new Error('Network error');
            } else {
                await new Promise((r) => setTimeout(r, 1200));
            }
            setFormData({ name: '', email: '', message: '' });
            setStatus({ type: 'success', message: 'Pesan berhasil dikirim!' });
        } catch {
            setStatus({ type: 'error', message: 'Gagal mengirim pesan. Coba lagi nanti.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section id="contact" className="relative overflow-hidden">
            <div className="glow-orb w-[350px] h-[350px] top-0 right-0 bg-[var(--accent-2)]" style={{ opacity: 0.04 }} />

            <div className="container max-w-4xl mx-auto relative z-10">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    <p className="section-label">{profile.contact.label}</p>
                    <h2 className="mb-3">
                        {profile.contact.headingTop}{' '}
                        <span className="gradient-text">{profile.contact.headingBottom}</span>
                    </h2>
                    <p className="text-[var(--text-muted)] mb-10 max-w-lg">
                        {profile.contact.subtitle}
                    </p>

                    <div className="grid lg:grid-cols-2 gap-8">
                        {/* Contact Info */}
                        <div className="space-y-3">
                            {contactInfo.map((info) => {
                                const Tag = info.href ? 'a' : 'div';
                                const props = info.href ? { href: info.href } : {};
                                return (
                                    <Tag
                                        key={info.label}
                                        {...props}
                                        className="card flex items-center gap-4 py-4"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--accent)]/15 to-[var(--accent-2)]/15 flex items-center justify-center shrink-0">
                                            <info.icon className="text-[var(--accent)]" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-[var(--text-muted)]">{info.label}</p>
                                            <p className="text-sm font-medium break-all">{info.value}</p>
                                        </div>
                                    </Tag>
                                );
                            })}

                            {/* Social */}
                            <div className="pt-4">
                                <p className="text-xs text-[var(--text-muted)] mb-3 font-medium uppercase tracking-wider">Sosial Media</p>
                                <div className="flex gap-3">
                                    {profile.social.map((social) => {
                                        const Icon = getIcon(social.icon);
                                        return (
                                            <a
                                                key={social.label}
                                                href={social.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={social.label}
                                                className="w-11 h-11 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--border-hover)] hover:shadow-[0_0_12px_var(--accent-glow)] transition-all"
                                            >
                                                <Icon className="text-lg" />
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="card space-y-4" noValidate>
                            <div>
                                <label htmlFor="name" className="block text-xs text-[var(--text-muted)] mb-1.5 font-medium">Nama</label>
                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="input-field"
                                    placeholder="Nama kamu"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-xs text-[var(--text-muted)] mb-1.5 font-medium">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="input-field"
                                    placeholder="email@contoh.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-xs text-[var(--text-muted)] mb-1.5 font-medium">Pesan</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                    minLength={10}
                                    className="input-field resize-none"
                                    placeholder="Tulis pesan kamu di sini..."
                                />
                            </div>

                            {status.type && (
                                <div className={`flex items-center gap-2 text-sm ${status.type === 'success' ? 'text-emerald-400' : 'text-red-400'}`}>
                                    {status.type === 'success' ? <HiCheckCircle /> : <HiExclamationCircle />}
                                    <span>{status.message}</span>
                                </div>
                            )}

                            <button
                                type="submit"
                                className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Mengirim...' : (
                                    <>Kirim Pesan <HiPaperAirplane className="rotate-90" /></>
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Footer */}
                    <div className="flex flex-col items-center mt-16 pt-6 border-t border-[var(--border-color)] gap-2">
                        <div className="flex items-center gap-2">
                            <img src={profile.logo} alt={profile.shortName} className="w-6 h-6 rounded object-contain" />
                            <span className="text-sm font-bold gradient-text">{profile.shortName}</span>
                        </div>
                        <p className="text-[var(--text-muted)] text-xs">
                            © {new Date().getFullYear()} {profile.name}
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
