import { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      const { token, user } = res.data.data;
      if (user.role !== 'ADMIN') throw new Error('Not an admin account');
      localStorage.setItem('adminToken', token);
      toast.success('Logged in');
      window.location.href = '/';
    } catch (err) {
      toast.error(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-mercury p-8 rounded-lg w-96 shadow-lg">
        <h2 className="text-white text-2xl font-bold mb-6">Admin Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-4 rounded bg-gray-800 text-white border border-gray-700 focus:border-sanfrancisco focus:outline-none"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-6 rounded bg-gray-800 text-white border border-gray-700 focus:border-sanfrancisco focus:outline-none"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-sanfrancisco text-white py-2 rounded hover:bg-blue-600 transition"
        >
          {loading ? 'Loading...' : 'Login'}
        </button>
      </form>
    </div>
  );
}