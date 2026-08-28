import { initializeApp, getApps, getApp } from "firebase/app";
import { 
    getFirestore, 
    collection, 
    getDocs, 
    addDoc, 
    updateDoc, 
    deleteDoc, 
    doc, 
    serverTimestamp,
    query,
    orderBy
} from "firebase/firestore";
import { 
    getAuth, 
    signInWithEmailAndPassword, 
    signOut, 
    onAuthStateChanged 
} from "firebase/auth";

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = () => {
    return Boolean(
        firebaseConfig.apiKey && 
        firebaseConfig.projectId && 
        !firebaseConfig.apiKey.includes('your_api_key')
    );
};

let app = null;
let db = null;
let auth = null;

if (isFirebaseConfigured()) {
    try {
        app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
        db = getFirestore(app);
        auth = getAuth(app);
    } catch (err) {
        console.warn("Firebase initialization skipped or failed:", err);
    }
}

export { db, auth };

// Firestore CRUD operations
export const fetchProjectsFromFirestore = async () => {
    if (!db) return null;
    try {
        const projectsRef = collection(db, "projects");
        const q = query(projectsRef, orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q).catch(async () => {
            // Fallback if index on createdAt is not created yet
            return await getDocs(projectsRef);
        });

        if (snapshot.empty) return [];

        return snapshot.docs.map(docSnap => ({
            id: docSnap.id,
            ...docSnap.data()
        }));
    } catch (error) {
        console.error("Error fetching projects from Firestore:", error);
        return null;
    }
};

export const addProjectToFirestore = async (projectData) => {
    if (!db) throw new Error("Firebase belum dikonfigurasi.");
    const projectsRef = collection(db, "projects");
    const docRef = await addDoc(projectsRef, {
        ...projectData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
    });
    return docRef.id;
};

export const updateProjectInFirestore = async (docId, projectData) => {
    if (!db) throw new Error("Firebase belum dikonfigurasi.");
    const projectRef = doc(db, "projects", docId);
    await updateDoc(projectRef, {
        ...projectData,
        updatedAt: serverTimestamp()
    });
};

export const deleteProjectFromFirestore = async (docId) => {
    if (!db) throw new Error("Firebase belum dikonfigurasi.");
    const projectRef = doc(db, "projects", docId);
    await deleteDoc(projectRef);
};

// Auth helpers
export const loginWithEmail = (email, password) => {
    if (!auth) throw new Error("Firebase Auth belum aktif.");
    return signInWithEmailAndPassword(auth, email, password);
};

export const logoutUser = () => {
    if (!auth) return Promise.resolve();
    return signOut(auth);
};

export const onAuthChange = (callback) => {
    if (!auth) {
        callback(null);
        return () => {};
    }
    return onAuthStateChanged(auth, callback);
};
