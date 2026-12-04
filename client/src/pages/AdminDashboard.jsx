import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { CheckCircle, XCircle, BookOpen, Clock, Calendar } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [borrows, setBorrows] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // If not a librarian, kick them out to the home page
  if (user?.role !== 'LIBRARIAN') {
    return <Navigate to="/" replace />;
  }

  const fetchData = async () => {
    try {
      const [borrowRes, bookingRes] = await Promise.all([
        api.get('/borrow-requests/admin/all'),
        api.get('/bookings/admin/all')
      ]);
      setBorrows(borrowRes.data);
      setBookings(bookingRes.data);
    } catch (err) {
      setError('Failed to load admin data. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpdateBorrowStatus = async (id, status) => {
    try {
      let dueDate;
      if (status === 'APPROVED') {
        // Set due date to 14 days from now
        const date = new Date();
        date.setDate(date.getDate() + 14);
        dueDate = date.toISOString();
      }
      
      await api.patch(`/borrow-requests/admin/${id}/status`, { status, dueDate });
      fetchData(); // Refresh list
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  if (loading) return <div className="text-center py-20 text-xl font-bold text-gray-500">Loading Admin Data...</div>;
  if (error) return <div className="text-center py-20 text-red-500 font-bold">{error}</div>;

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900">Librarian Dashboard</h1>
        <p className="text-gray-500 mt-2">Manage borrow requests and study space bookings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Borrow Requests Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="bg-blue-600 px-6 py-4 border-b border-blue-700">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen className="h-5 w-5" /> Borrow Requests
            </h2>
          </div>
          <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
            {borrows.length === 0 ? (
              <p className="p-6 text-center text-gray-500">No borrow requests found.</p>
            ) : (
              borrows.map(req => (
                <div key={req.id} className="p-6 flex flex-col gap-4 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-900">{req.bookTitle}</h3>
                      <p className="text-sm text-gray-500">Requested by: <span className="font-medium text-gray-800">{req.user.name}</span></p>
                    </div>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      req.status === 'REQUESTED' ? 'bg-yellow-100 text-yellow-800' :
                      req.status === 'APPROVED' ? 'bg-blue-100 text-blue-800' :
                      req.status === 'BORROWED' ? 'bg-purple-100 text-purple-800' :
                      req.status === 'RETURNED' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {req.status}
                    </span>
                  </div>
                  
                  {req.fineAmount > 0 && !req.isPaid && (
                    <div className="text-sm text-red-600 font-semibold bg-red-50 p-2 rounded">
                      Fine Due: KES {req.fineAmount}
                    </div>
                  )}

                  <div className="flex gap-2 mt-2">
                    {req.status === 'REQUESTED' && (
                      <>
                        <button onClick={() => handleUpdateBorrowStatus(req.id, 'APPROVED')} className="flex-1 bg-blue-600 text-white px-3 py-1.5 rounded text-sm font-medium hover:bg-blue-700 flex justify-center items-center gap-1">
                          <CheckCircle className="h-4 w-4" /> Approve
                        </button>
                        <button onClick={() => handleUpdateBorrowStatus(req.id, 'CANCELLED')} className="flex-1 bg-gray-200 text-gray-800 px-3 py-1.5 rounded text-sm font-medium hover:bg-gray-300 flex justify-center items-center gap-1">
                          <XCircle className="h-4 w-4" /> Reject
                        </button>
                      </>
                    )}
                    {req.status === 'APPROVED' && (
                      <button onClick={() => handleUpdateBorrowStatus(req.id, 'BORROWED')} className="w-full bg-purple-600 text-white px-3 py-1.5 rounded text-sm font-medium hover:bg-purple-700">
                        Mark as Picked Up
                      </button>
                    )}
                    {req.status === 'BORROWED' && (
                      <button onClick={() => handleUpdateBorrowStatus(req.id, 'RETURNED')} className="w-full bg-green-600 text-white px-3 py-1.5 rounded text-sm font-medium hover:bg-green-700">
                        Mark as Returned
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Bookings Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="bg-purple-600 px-6 py-4 border-b border-purple-700">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Calendar className="h-5 w-5" /> Space Bookings
            </h2>
          </div>
          <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
            {bookings.length === 0 ? (
              <p className="p-6 text-center text-gray-500">No bookings found.</p>
            ) : (
              bookings.map(book => (
                <div key={book.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-900">{book.space.name}</h3>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-100 text-blue-800">
                      {book.status}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>User: <span className="font-medium">{book.user.name}</span></p>
                    <p className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {new Date(book.date).toLocaleDateString()}</p>
                    <p className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {new Date(book.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - {new Date(book.endTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}