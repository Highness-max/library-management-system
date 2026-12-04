import { Link, useNavigate } from 'react-router-dom';
import { Library, ShoppingCart, LogOut, User, Calendar } from 'lucide-react';
import { useReadingList } from '../context/ReadingListContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { readingList } = useReadingList();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <Library className="h-8 w-8 text-blue-600" />
            <span className="font-extrabold text-xl tracking-tight text-gray-900">PLP Library</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link to="/booking" className="text-gray-600 hover:text-blue-600 flex items-center gap-1 font-medium transition-colors">
              <Calendar className="h-5 w-5" />
              <span className="hidden sm:inline">Book Space</span>
            </Link>

            <Link to="/reading-list" className="relative text-gray-600 hover:text-blue-600 transition-colors">
              <ShoppingCart className="h-6 w-6" />
              {readingList.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-bounce">
                  {readingList.length}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-4">
                <span className="hidden md:block text-sm font-medium text-gray-700">
                  Hi, {user.name.split(' ')[0]}
                </span>
                <button onClick={logout} className="text-gray-600 hover:text-red-600 flex items-center gap-1 font-medium transition-colors">
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}