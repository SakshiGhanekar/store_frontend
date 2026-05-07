import React, { useState } from "react";
import api from "../api/axios.ts";
import toast from "react-hot-toast";
import { X, Lock, Key, ShieldCheck, Loader2 } from "lucide-react";

interface PasswordModalProps {
    onClose: () => void;
}

const PasswordModal: React.FC<PasswordModalProps> = ({ onClose }) => {
    const [form, setForm] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (form.newPassword !== form.confirmPassword) {
            return toast.error("Passwords do not match");
        }

        setLoading(true);
        try {
            await api.put("/users/change-password", { 
                oldPassword: form.oldPassword, 
                newPassword: form.newPassword 
            });
            toast.success("Password updated successfully!");
            onClose();
        } catch (error: any) {
            toast.error(error.response?.data?.errors?.[0]?.message || error.response?.data?.message || "Failed to update password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
            <div className="glass w-full max-w-md rounded-[2.5rem] shadow-2xl relative border border-white/10 overflow-hidden">
                <div className="bg-indigo-600/10 p-12 flex flex-col items-center">
                    <div className="bg-indigo-600 p-4 rounded-3xl shadow-xl mb-4">
                        <Lock className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-2xl font-black text-white">Security Update</h2>
                    <p className="text-gray-400 text-sm mt-1">Update your account credentials</p>
                </div>

                <form onSubmit={handleSubmit} className="p-10 space-y-5">
                    <div className="space-y-2">
                        <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest pl-2">Current Password</label>
                        <div className="relative">
                            <Key className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                            <input 
                                type="password" 
                                required 
                                className="input-field w-full pl-12 py-3" 
                                placeholder="••••••••"
                                value={form.oldPassword} 
                                onChange={e => setForm({...form, oldPassword: e.target.value})} 
                            />
                        </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-white/5">
                        <div className="space-y-2">
                            <label className="text-[10px] text-gray-400 font-black uppercase tracking-widest pl-2">New Password (8-16 characters)</label>
                            <div className="relative">
                                <ShieldCheck className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500/50" />
                                <input 
                                    type="password" 
                                    required 
                                    minLength={8}
                                    maxLength={16}
                                    className="input-field w-full pl-12 py-3" 
                                    placeholder="••••••••"
                                    value={form.newPassword} 
                                    onChange={e => setForm({...form, newPassword: e.target.value})} 
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] text-gray-400 font-black uppercase tracking-widest pl-2">Confirm New Password</label>
                            <input 
                                type="password" 
                                required 
                                className="input-field w-full py-3" 
                                placeholder="••••••••"
                                value={form.confirmPassword} 
                                onChange={e => setForm({...form, confirmPassword: e.target.value})} 
                            />
                        </div>
                    </div>

                    <div className="flex space-x-3 pt-6">
                        <button 
                            type="button" 
                            onClick={onClose}
                            className="flex-1 border border-white/10 hover:bg-white/5 text-gray-400 font-bold py-4 rounded-2xl transition-all uppercase tracking-widest text-xs"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            disabled={loading}
                            className="flex-[2] bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-2xl transition-all uppercase tracking-widest text-xs shadow-xl shadow-indigo-500/20 disabled:opacity-50 flex items-center justify-center"
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Update Credentials"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PasswordModal;
