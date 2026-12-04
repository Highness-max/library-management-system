import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useReadingList } from '../context/ReadingListContext';

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const { dispatch } = useReadingList();
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.post('/auth/login', formData);

      // ── STRETCH GOAL: Merge Guest Reading List ──
      // If a guest added books before logging in, we merge them now
      const guestList = JSON.parse(localStorage.getItem('guestReadingList')) || [];
      const userList = JSON.parse(localStorage.getItem('readingList')) || [];
      
      if (guestList.length > 0) {
        const mergedList = [...userList];
        
        // Add guest books, avoiding duplicates
        guestList.forEach(guestBook => {
          if (!mergedList.find(b => b.id === guestBook.id)) {
            mergedList.push(guestBook);
          }
        });
        
        // Save the merged list to localStorage
        localStorage.setItem('readingList', JSON.stringify(mergedList));
        
        // Clean up the guest list
        localStorage.removeItem('guestReadingList');
        
        // Update the Context API instantly so the Navbar badge updates
        dispatch({ type: 'INITIALIZE', payload: mergedList });
      }
      // ────────────────────────────────────────────

      // Log the user in (saves JWT to localStorage and sets AuthContext state)
      login(res.data.access_token, res.data.user);
      
      // Redirect to home page
      navigate('/');
      
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 bg-gray-50">
      <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">Welcome Back</h2>
          <p className="text-gray-500 mt-2 text-sm">Log in to access your reading list and book spaces.</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm font-medium text-center border border-red-100">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input 
                required 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-gray-50 focus:bg-white"
                placeholder="amina@plp.ac.ke" 
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input 
                required 
                type="password" 
                name="password" 
                value={formData.password} 
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-gray-50 focus:bg-white"
                placeholder="••••••••" 
              />
            </div>
          </div>
          
          <button 
            disabled={loading} 
            type="submit" 
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-md disabled:opacity-70 disabled:cursor-not-allowed mt-2"
          >
            {loading ? 'Logging in...' : 'Log In'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-600">
          Don't have an account? <Link to="/register" className="text-blue-600 font-bold hover:underline">Register here</Link>
        </p>
      </div>
    </div>
  );
}