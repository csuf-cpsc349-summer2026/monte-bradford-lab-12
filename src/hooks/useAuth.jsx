import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
    updateProfile
} from "firebase/auth";
import { auth } from "../firebase.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user);
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    async function signUp({ firstName, lastName, email, password }) {
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        const displayName = `${firstName.trim()} ${lastName.trim()}`.trim();

        if (displayName) {
            await updateProfile(credential.user, { displayName });
            setCurrentUser({ ...credential.user, displayName });
        }

        return credential.user;
    }

    function logIn(email, password) {
        return signInWithEmailAndPassword(auth, email, password);
    }

    // TODO: Lab 11 task - add logInWithGoogle().
    // Hint: import signInWithPopup from firebase/auth and call it with auth plus your Google provider.

    function logOut() {
        return signOut(auth);
    }

    const value = useMemo(() => ({
        currentUser,
        loading,
        signUp,
        logIn,
        logOut
    }), [currentUser, loading]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider.");
    }

    return context;
}
