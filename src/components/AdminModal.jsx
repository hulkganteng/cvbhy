import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    HiX, 
    HiLockClosed, 
    HiLogout, 
    HiPlus, 
    HiPencil, 
    HiTrash, 
    HiCheckCircle, 
    HiExclamationCircle, 
    HiRefresh, 
    HiCloudUpload 
} from 'react-icons/hi';
import { 
    isFirebaseConfigured, 
    loginWithEmail, 
    logoutUser, 
    onAuthChange,
    fetchProjectsFromFirestore,
    addProjectToFirestore,
    updateProjectInFirestore,
    deleteProjectFromFirestore
} from '../utils/firebase';
import initialProjects from '../data/projects.json';

const emptyForm = {
    title: '',
    shortDescription: '',
    fullDescription: '',
    image: '',
    year: new Date().getFullYear().toString(),
    role: 'Frontend',
    tags: '',
    techStack: '',
    liveUrl: '',
    codeUrl: '',
    color: '#06B6D4',
    featured: true
};

const AdminModal = ({ isOpen, onClose, onDataUpdated }) => {
    const [user, setUser] = useState(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: null, message: '' });

    const [projects, setProjects] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState(emptyForm);
    const [isMigrating, setIsMigrating] = useState(false);

    const configured = isFirebaseConfigured();

    useEffect(() => {
        if (!isOpen) return;
        const unsubscribe = onAuthChange((currentUser) => {
            setUser(currentUser);
            if (currentUser) {
                loadProjects();
            }
        });
        return () => unsubscribe();
    }, [isOpen]);

    const loadProjects = async () => {
        setLoading(true);
        const data = await fetchProjectsFromFirestore();
        if (data !== null) {
            setProjects(data);
        }
        setLoading(false);
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setStatus({ type: null, message: '' });
        setLoading(true);
        try {
            await loginWithEmail(email, password);
            setStatus({ type: 'success', message: 'Berhasil login!' });
            loadProjects();
        } catch (err) {
            let msg = 'Gagal login. Periksa email & password Anda.';
            if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
                msg = 'Email atau password salah. Pastikan user sudah dibuat di Firebase Console > Authentication > Users.';
            } else if (err.code === 'auth/too-many-requests') {
                msg = 'Terlalu banyak percobaan gagal. Coba lagi beberapa saat.';
            } else if (err.code === 'auth/invalid-email') {
                msg = 'Format email tidak valid.';
            } else if (err.message) {
                msg = err.message;
            }
            setStatus({ type: 'error', message: msg });
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await logoutUser();
        setUser(null);
        setIsEditing(false);
        setEditingId(null);
        setFormData(emptyForm);
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: null, message: '' });
        setLoading(true);

        const projectPayload = {
            title: formData.title,
            shortDescription: formData.shortDescription,
            fullDescription: formData.fullDescription,
            image: formData.image || '/vite.svg',
            gallery: [formData.image || '/vite.svg'],
            year: formData.year,
            role: formData.role,
            tags: typeof formData.tags === 'string' 
                ? formData.tags.split(',').map(t => t.trim()).filter(Boolean) 
                : formData.tags,
            techStack: typeof formData.techStack === 'string' 
                ? formData.techStack.split(',').map(t => t.trim()).filter(Boolean) 
                : formData.techStack,
            liveUrl: formData.liveUrl,
            codeUrl: formData.codeUrl,
            color: formData.color || '#06B6D4',
            featured: Boolean(formData.featured)
        };

        try {
            if (editingId) {
                await updateProjectInFirestore(editingId, projectPayload);
                setStatus({ type: 'success', message: 'Project berhasil diperbarui!' });
            } else {
                await addProjectToFirestore(projectPayload);
                setStatus({ type: 'success', message: 'Project baru berhasil ditambahkan!' });
            }
            setIsEditing(false);
            setEditingId(null);
            setFormData(emptyForm);
            await loadProjects();
            if (onDataUpdated) onDataUpdated();
        } catch (err) {
            setStatus({ type: 'error', message: err.message || 'Gagal menyimpan project.' });
        } finally {
            setLoading(false);
        }
    };

    const handleEditClick = (project) => {
        setEditingId(project.id);
        setFormData({
            title: project.title || '',
            shortDescription: project.shortDescription || '',
            fullDescription: project.fullDescription || '',
            image: project.image || '',
            year: project.year || '',
            role: project.role || '',
            tags: Array.isArray(project.tags) ? project.tags.join(', ') : (project.tags || ''),
            techStack: Array.isArray(project.techStack) ? project.techStack.join(', ') : (project.techStack || ''),
            liveUrl: project.liveUrl || '',
            codeUrl: project.codeUrl || '',
            color: project.color || '#06B6D4',
            featured: project.featured ?? true
        });
        setIsEditing(true);
        setStatus({ type: null, message: '' });
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Yakin ingin menghapus project ini?')) return;
        setLoading(true);
        try {
            await deleteProjectFromFirestore(id);
            setStatus({ type: 'success', message: 'Project berhasil dihapus.' });
            await loadProjects();
            if (onDataUpdated) onDataUpdated();
        } catch (err) {
            setStatus({ type: 'error', message: 'Gagal menghapus project.' });
        } finally {
            setLoading(false);
        }
    };

    const handleMigrateInitialData = async () => {
        if (!window.confirm('Import semua data awal dari projects.json ke Firebase Firestore?')) return;
        setIsMigrating(true);
        setStatus({ type: null, message: '' });
        try {
            for (const proj of initialProjects) {
                const { id, ...dataWithoutId } = proj;
                await addProjectToFirestore(dataWithoutId);
            }
            setStatus({ type: 'success', message: 'Semua project awal berhasil diimport ke Firebase!' });
            await loadProjects();
            if (onDataUpdated) onDataUpdated();
        } catch (err) {
            setStatus({ type: 'error', message: 'Gagal import: ' + err.message });
        } finally {
            setIsMigrating(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    className="card max-w-3xl w-full max-h-[90vh] overflow-y-auto relative p-6 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)]"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--border-color)]">
                        <div className="flex items-center gap-2">
                            <span className="p-2 rounded-lg bg-[var(--accent-subtle)] text-[var(--accent)]">
                                <HiLockClosed className="text-lg" />
                            </span>
                            <div>
                                <h3 className="text-lg font-bold">Admin Panel Portfolio</h3>
                                <p className="text-xs text-[var(--text-muted)]">
                                    {user ? `Login sebagai: ${user.email}` : 'Kelola data proyek tanpa edit kode'}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            {user && (
                                <button
                                    onClick={handleLogout}
                                    className="p-2 text-xs rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors flex items-center gap-1"
                                    title="Keluar"
                                >
                                    <HiLogout /> Logout
                                </button>
                            )}
                            <button
                                onClick={onClose}
                                className="w-8 h-8 rounded-lg border border-[var(--border-color)] flex items-center justify-center text-[var(--text-muted)] hover:text-white transition-colors"
                            >
                                <HiX />
                            </button>
                        </div>
                    </div>

                    {/* Status Alert */}
                    {status.message && (
                        <div className={`p-3 rounded-lg text-sm mb-4 flex items-center gap-2 ${
                            status.type === 'success' 
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                : 'bg-red-500/10 text-red-400 border border-red-500/20'
                        }`}>
                            {status.type === 'success' ? <HiCheckCircle className="text-lg flex-shrink-0" /> : <HiExclamationCircle className="text-lg flex-shrink-0" />}
                            <span>{status.message}</span>
                        </div>
                    )}

                    {/* Firebase not configured warning */}
                    {!configured && (
                        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-sm space-y-2 mb-4">
                            <div className="font-semibold flex items-center gap-2">
                                <HiExclamationCircle className="text-base" /> Konfigurasi Firebase Diperlukan
                            </div>
                            <p className="text-xs text-amber-200/80 leading-relaxed">
                                Buat file <code className="px-1.5 py-0.5 bg-amber-950/40 rounded">.env</code> di root project dan salin isi dari <code className="px-1.5 py-0.5 bg-amber-950/40 rounded">.env.example</code> dengan konfigurasi Firebase Anda.
                            </p>
                        </div>
                    )}

                    {/* Login Form */}
                    {!user && configured && (
                        <form onSubmit={handleLogin} className="space-y-4 max-w-sm mx-auto py-6">
                            <div>
                                <label className="block text-xs text-[var(--text-muted)] mb-1 font-medium">Email Admin</label>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@example.com"
                                    className="input-field"
                                />
                            </div>
                            <div>
                                <label className="block text-xs text-[var(--text-muted)] mb-1 font-medium">Password</label>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="input-field"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary w-full justify-center mt-2"
                            >
                                {loading ? 'Memproses...' : 'Masuk ke Admin Panel'}
                            </button>
                        </form>
                    )}

                    {/* Admin Dashboard */}
                    {user && (
                        <div className="space-y-6">
                            {/* Actions Top Bar */}
                            <div className="flex items-center justify-between flex-wrap gap-2">
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsEditing(false);
                                            setEditingId(null);
                                            setFormData(emptyForm);
                                        }}
                                        className={`text-xs px-3 py-2 rounded-lg border transition-colors ${
                                            !isEditing 
                                                ? 'bg-[var(--accent)] text-black font-semibold border-[var(--accent)]' 
                                                : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:text-white'
                                        }`}
                                    >
                                        Daftar Project ({projects.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsEditing(true);
                                            setEditingId(null);
                                            setFormData(emptyForm);
                                        }}
                                        className={`text-xs px-3 py-2 rounded-lg border flex items-center gap-1 transition-colors ${
                                            isEditing && !editingId
                                                ? 'bg-[var(--accent)] text-black font-semibold border-[var(--accent)]' 
                                                : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:text-white'
                                        }`}
                                    >
                                        <HiPlus /> Tambah Project
                                    </button>
                                </div>

                                {projects.length === 0 && (
                                    <button
                                        type="button"
                                        onClick={handleMigrateInitialData}
                                        disabled={isMigrating}
                                        className="text-xs px-3 py-2 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/30 flex items-center gap-1.5"
                                    >
                                        <HiCloudUpload />
                                        {isMigrating ? 'Mengimport...' : 'Import Data Default ke Firebase'}
                                    </button>
                                )}
                            </div>

                            {/* Project Form */}
                            {isEditing ? (
                                <form onSubmit={handleFormSubmit} className="space-y-4 pt-2">
                                    <h4 className="font-semibold text-sm text-[var(--accent)]">
                                        {editingId ? 'Edit Project' : 'Tambah Project Baru'}
                                    </h4>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs text-[var(--text-muted)] mb-1">Judul Project *</label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.title}
                                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                                className="input-field"
                                                placeholder="Contoh: Aplikasi E-Commerce"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-[var(--text-muted)] mb-1">URL / Path Gambar *</label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.image}
                                                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                                className="input-field"
                                                placeholder="Contoh: /Smartcorn.png atau URL online"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs text-[var(--text-muted)] mb-1">Deskripsi Singkat (Card) *</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.shortDescription}
                                            onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                                            className="input-field"
                                            placeholder="Deskripsi 1-2 kalimat untuk card..."
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs text-[var(--text-muted)] mb-1">Deskripsi Lengkap (Modal Pop-up)</label>
                                        <textarea
                                            rows={3}
                                            value={formData.fullDescription}
                                            onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                                            className="input-field resize-none"
                                            placeholder="Penjelasan detail tentang project, fitur, dan peran Anda..."
                                        />
                                    </div>

                                    <div className="grid md:grid-cols-3 gap-4">
                                        <div>
                                            <label className="block text-xs text-[var(--text-muted)] mb-1">Tahun</label>
                                            <input
                                                type="text"
                                                value={formData.year}
                                                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                                                className="input-field"
                                                placeholder="2024"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-[var(--text-muted)] mb-1">Role / Peran</label>
                                            <input
                                                type="text"
                                                value={formData.role}
                                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                                className="input-field"
                                                placeholder="Frontend / Full Stack"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-[var(--text-muted)] mb-1">Warna Aksen</label>
                                            <input
                                                type="text"
                                                value={formData.color}
                                                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                                                className="input-field"
                                                placeholder="#06B6D4"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs text-[var(--text-muted)] mb-1">Tags Card (pisahkan koma)</label>
                                            <input
                                                type="text"
                                                value={formData.tags}
                                                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                                className="input-field"
                                                placeholder="React, AI, Tailwind"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-[var(--text-muted)] mb-1">Tech Stack Detail (pisahkan koma)</label>
                                            <input
                                                type="text"
                                                value={formData.techStack}
                                                onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
                                                className="input-field"
                                                placeholder="React, Tailwind CSS, Python, MySQL"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs text-[var(--text-muted)] mb-1">Link GitHub / Kode</label>
                                            <input
                                                type="url"
                                                value={formData.codeUrl}
                                                onChange={(e) => setFormData({ ...formData, codeUrl: e.target.value })}
                                                className="input-field"
                                                placeholder="https://github.com/..."
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-[var(--text-muted)] mb-1">Link Live Demo</label>
                                            <input
                                                type="url"
                                                value={formData.liveUrl}
                                                onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                                                className="input-field"
                                                placeholder="https://..."
                                            />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 pt-2">
                                        <input
                                            type="checkbox"
                                            id="featured"
                                            checked={formData.featured}
                                            onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                                            className="w-4 h-4 rounded accent-[var(--accent)]"
                                        />
                                        <label htmlFor="featured" className="text-xs text-[var(--text-secondary)] cursor-pointer">
                                            Tampilkan sebagai Featured Project
                                        </label>
                                    </div>

                                    <div className="flex gap-2 pt-4 border-t border-[var(--border-color)]">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="btn-primary"
                                        >
                                            {loading ? 'Menyimpan...' : (editingId ? 'Simpan Perubahan' : 'Tambah Project')}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setIsEditing(false);
                                                setEditingId(null);
                                                setFormData(emptyForm);
                                            }}
                                            className="btn-secondary"
                                        >
                                            Batal
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                /* List of Projects */
                                <div className="space-y-3">
                                    {projects.length === 0 ? (
                                        <div className="text-center py-8 text-[var(--text-muted)] text-sm">
                                            Belum ada project di Firestore. Klik "Tambah Project" atau "Import Data Default" di atas.
                                        </div>
                                    ) : (
                                        projects.map((proj) => (
                                            <div
                                                key={proj.id}
                                                className="flex items-center justify-between p-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] hover:border-[var(--border-hover)] transition-colors gap-3"
                                            >
                                                <div className="flex items-center gap-3 overflow-hidden">
                                                    {proj.image && (
                                                        <img
                                                            src={proj.image}
                                                            alt={proj.title}
                                                            className="w-12 h-12 rounded-lg object-cover flex-shrink-0 bg-[var(--bg-secondary)]"
                                                        />
                                                    )}
                                                    <div className="truncate">
                                                        <div className="font-semibold text-sm truncate">{proj.title}</div>
                                                        <div className="text-xs text-[var(--text-muted)] truncate">
                                                            {proj.year || '-'} · {proj.role || 'Project'}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-2 flex-shrink-0">
                                                    <button
                                                        onClick={() => handleEditClick(proj)}
                                                        className="p-2 rounded-lg border border-[var(--border-color)] hover:border-[var(--accent)] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors text-xs flex items-center gap-1"
                                                        title="Edit"
                                                    >
                                                        <HiPencil /> Edit
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(proj.id)}
                                                        className="p-2 rounded-lg border border-red-500/20 hover:border-red-500/50 text-red-400 hover:bg-red-500/10 transition-colors text-xs flex items-center gap-1"
                                                        title="Hapus"
                                                    >
                                                        <HiTrash />
                                                    </button>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default AdminModal;
