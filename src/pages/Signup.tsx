import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { UserPlus } from "lucide-react";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "USER" as "USER" | "OWNER",
  });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/signup", formData);
      login(res.data.token, res.data.user);
      toast.success("Signup successful!");
      navigate("/");
    } catch (error: any) {
      if (error.response?.data?.errors) {
          toast.error(error.response.data.errors[0].message);
      } else {
          toast.error(error.response?.data?.message || "Signup failed");
      }
    }
  };

  return (
    <div className="flex items-center justify-center pt-10">
      <div className="glass p-8 rounded-2xl w-full max-w-md shadow-2xl">
        <div className="flex flex-col items-center mb-6">
          <div className="bg-indigo-600/20 p-4 rounded-full mb-4">
            <UserPlus className="w-8 h-8 text-indigo-500" />
          </div>
          <h1 className="text-3xl font-bold">Create Account</h1>
          <p className="text-gray-400 mt-2">Join our store rating platform</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Full Name (20-60 chars)</label>
            <input
              type="text"
              className="input-field w-full"
              placeholder="Min 20 characters required"
              minLength={20}
              maxLength={60}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
            <input
              type="email"
              className="input-field w-full"
              placeholder="email@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Password (8-16 chars, 1 Upper, 1 Special)</label>
            <input
              type="password"
              className="input-field w-full"
              placeholder="••••••••"
              minLength={8}
              maxLength={16}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Address (Max 400)</label>
            <textarea
              className="input-field w-full"
              placeholder="Enter your address..."
              maxLength={400}
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Role</label>
            <select
              className="input-field w-full"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
            >
              <option value="USER">Normal User</option>
              <option value="OWNER">Store Owner</option>
            </select>
          </div>
          <button type="submit" className="btn-primary w-full py-3 mt-4">
            Create Account
          </button>
        </form>

        <p className="text-center mt-6 text-gray-400">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-400 hover:text-indigo-300 transition-colors">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
