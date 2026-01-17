/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react-hooks/exhaustive-deps */

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo, } from "react";
import { toast } from "react-toastify";
import API from "../api/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(() => localStorage.getItem("token"));
    const [loading, setLoading] = useState(false);
    const [authLoading, setAuthLoading] = useState(true);

    /* ---------------- Fetch Logged-in User ---------------- */
    const fetchUser = useCallback(async () => {
        if (!token) return;

        try {
            const { data } = await API.get("/auth/me");
            setUser(data.user);
        } catch {
            logout();
        }
    }, [token]);

    useEffect(() => {
        fetchUser().finally(() => setAuthLoading(false));
    }, [fetchUser]);


    /* ---------------- Auth Actions ---------------- */
    const login = useCallback(async (email, password) => {
        setLoading(true);
        try {
            const { data } = await API.post("/auth/login", { email, password });
            setUser(data.user);
            setToken(data.token);
            localStorage.setItem("token", data.token);
            toast.success("Login successful");
            return true;
        } catch (err) {
            toast.error(err.response?.data?.message || "Login failed");
            return false;
        } finally {
            setLoading(false);
        }
    }, []);

    const logout = useCallback(() => {
        setUser(null);
        setToken(null);
        localStorage.removeItem("token");
        window.location.href = "/login";
    }, []);

    /* ---------------- Notes APIs ---------------- */
    const getNotes = useCallback(async (params = {}) => {
        try {
            const { data } = await API.get("/notes", { params });
            return data;
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to load notes");
            return { success: false, data: [] };
        }
    }, []);

    const getNoteById = useCallback(async (id) => {
        const { data } = await API.get(`/notes/${id}`);
        return data.note;
    }, []);

    const createNote = useCallback(async (payload) => {
        const { data } = await API.post("/notes", payload);
        toast.success("Note created");
        return data;
    }, []);

    const updateNote = useCallback(async (id, payload) => {
        const { data } = await API.put(`/notes/${id}`, payload);
        toast.success("Note updated");
        return data;
    }, []);

    const deleteNote = useCallback(async (id) => {
        const { data } = await API.delete(`/notes/${id}`);
        toast.success("Note deleted");
        return data;
    }, []);

    /* ---------------- Tenant APIs ---------------- */
    const getAllTenants = useCallback(async () => {
        const { data } = await API.get("/tenants");
        return data;
    }, []);

    const upgradeTenant = useCallback(async () => {
        if (!user?.tenantId?.slug) return;
        const { data } = await API.post(`/tenants/${user.tenantId.slug}/upgrade`);
        toast.success("Tenant upgraded");
        fetchUser();
        return data;
    }, [user, fetchUser]);

    /* ---------------- Invitations ---------------- */
    const [invitations, setInvitations] = useState([]);

    const fetchInvitations = useCallback(async () => {
        const { data } = await API.get("/invitations");
        setInvitations(data);
    }, []);

    const handleInvite = useCallback(async (payload) => {
        await API.post("/invitations/invite", payload);
        fetchInvitations();
        toast.success("Invitation sent");
    }, [fetchInvitations]);

    const handleResend = useCallback(async (id) => {
        await API.post(`/invitations/${id}/resend`);
        fetchInvitations();
        toast.success("Invitation resent");
    }, [fetchInvitations]);

    const handleCancel = useCallback(async (id) => {
        await API.delete(`/invitations/${id}`);
        fetchInvitations();
        toast.success("Invitation deleted");
    }, [fetchInvitations]);

    /* ---------------- Context Value (Memoized) ---------------- */
    const value = useMemo(() => ({
        user, token, loading, authLoading, login, logout,
        getNotes, getNoteById, createNote, updateNote, deleteNote,
        getAllTenants, upgradeTenant,
        invitations, fetchInvitations, handleInvite, handleResend, handleCancel,
    }),
        [user, token, loading, authLoading, invitations, login, logout, getNotes,]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
