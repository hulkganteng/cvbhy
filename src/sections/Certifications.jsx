import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiBadgeCheck, HiExternalLink } from 'react-icons/hi';
import certifications from '../data/certifications.json';

const Certifications = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    if (!certifications || certifications.length === 0) return null;

    return (
        <section id="certifications">
            <div className="container">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-sm text-[var(--accent)] font-medium mb-2">Sertifikasi</p>
                    <h2 className="mb-10">Sertifikat</h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {certifications.map((cert) => (
                            <div key={cert.id} className="card">
                                {cert.image && (
                                    <div className="h-36 rounded-lg overflow-hidden mb-3">
                                        <img src={cert.image} alt={cert.title} className="w-full h-full object-cover" loading="lazy" />
                                    </div>
                                )}
                                {!cert.image && (
                                    <div className="h-36 rounded-lg mb-3 flex items-center justify-center bg-[var(--accent-subtle)]">
                                        <HiBadgeCheck className="text-4xl text-[var(--accent)]" />
                                    </div>
                                )}
                                <h3 className="font-semibold mb-1">{cert.title}</h3>
                                <p className="text-sm text-[var(--accent)]">{cert.issuer}</p>
                                <p className="text-xs text-[var(--text-muted)] mb-2">{cert.date}</p>
                                {cert.credentialUrl && (
                                    <a
                                        href={cert.credentialUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-sm text-[var(--accent)]"
                                    >
                                        Lihat <HiExternalLink />
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Certifications;
