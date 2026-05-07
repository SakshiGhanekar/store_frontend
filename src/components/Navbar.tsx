import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut, Store, User, PieChart, Key } from "lucide-react";
import PasswordModal from "./PasswordModal.tsx";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const navigate = useNavigate();

  if (!user) return null;

  return (
    <>
      <nav className="glass sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl">
        <div className="max-w-[1600px] mx-auto px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2.5 rounded-2xl shadow-lg shadow-indigo-500/20">
              <Store className="w-6 h-6 text-white" />
            </div>
            <span className="font-black text-2xl tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">RatingHub</span>
          </Link>

          <div className="flex items-center space-x-8">
            <div className="hidden md:flex items-center space-x-6">
              {user.role === 'ADMIN' && (
                <Link to="/admin" className="text-gray-400 hover:text-white transition-all font-bold text-sm flex items-center space-x-2">
                  <PieChart className="w-4 h-4" />
                  <span>Admin</span>
                </Link>
              )}
              {user.role === 'OWNER' && (
                <Link to="/owner" className="text-gray-400 hover:text-white transition-all font-bold text-sm flex items-center space-x-2">
                  <PieChart className="w-4 h-4" />
                  <span>My Store</span>
                </Link>
              )}
              {user.role === 'USER' && (
                <Link to="/dashboard" className="text-gray-400 hover:text-white transition-all font-bold text-sm flex items-center space-x-2">
                  <Store className="w-4 h-4" />
                  <span>Explore</span>
                </Link>
              )}
            </div>

            <div className="flex items-center space-x-6 border-l border-white/10 pl-8 h-10">
              <div className="flex items-center space-x-4">
                <div className="flex flex-col text-right">
                  <p className="text-sm font-black text-white leading-none mb-0.5">{user.name.split(' ')[0]}</p>
                  <p className="text-[10px] text-indigo-400 font-black uppercase tracking-widest">{user.role}</p>
                </div>
                <div className="relative group cursor-pointer" onClick={() => setShowPasswordModal(true)}>
                  <div className="bg-white/5 p-2 rounded-xl group-hover:bg-indigo-600/20 transition-all border border-white/5 group-hover:border-indigo-500/30">
                    <Key className="w-5 h-5 text-gray-400 group-hover:text-indigo-400 transition-colors" />
                  </div>
                </div>
              </div>
              
              <button
                onClick={logout}
                className="text-gray-500 hover:text-red-400 transition-all p-2 rounded-xl hover:bg-red-400/10"
                title="Logout"
              >
                <LogOut className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>
      {showPasswordModal && <PasswordModal onClose={() => setShowPasswordModal(false)} />}
    </>
  );
};

export default Navbar;
