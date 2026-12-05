import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, User, Hash, Calendar, Layers, PlusCircle, CheckCircle, Star } from 'lucide-react';
import api from '../api/axios';
import { useReadingList } from '../context/ReadingListContext';
import { useAuth } from '../context/AuthContext';

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [reviewError, setReviewError] = useState('');
  
  const { readingList, dispatch } = useReadingList();
  const { user } = useAuth();

  const fetchBook = () => {
    setLoading(true);
    api.get(`/books/${id}`)
      .then(res => setBook(res.data))
      .catch(() => setError('Book not found.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchBook();
  }, [id]);

  const isAlreadyAdded = book && readingList.some((b) => b.id === book.id);

  const handleAddToList = () => {
    if (!isAlreadyAdded) {
      dispatch({ type: 'ADD_BOOK', payload: book });
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError('');
    try {
      await api.post(`/books/${id}/reviews`, reviewForm);
      setReviewForm({ rating: 5, comment: '' });
      fetchBook(); // Refresh to show new review
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Failed to submit review');
    }
  };

  if (loading) return <div className="text-center py-20 text-xl font-semibold text-gray-600">Loading details...</div>;
  if (error) return <div className="text-center py-20 text-red-500 font-bold">{error}</div>;
  if (!book) return null;

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8 font-medium transition-colors">
          <ArrowLeft className="h-5 w-5 mr-2" /> Back to Catalog
        </Link>
        
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col md:flex-row mb-8">
          <div className="md:w-1/3 bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center p-10 min-h-[300px]">
            {book.coverUrl ? (
               <img src={book.coverUrl} alt={book.title} className="w-full rounded-lg shadow-2xl" />
            ) : (
               <BookOpen className="h-32 w-32 text-white/40" />
            )}
          </div>
          
          <div className="p-8 md:p-12 md:w-2/3 flex flex-col">
            <div className="mb-2">
              <span className="inline-block bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                {book.genre?.name || 'Uncategorized'}
              </span>
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-2 leading-tight">{book.title}</h1>
            <p className="text-xl text-gray-600 mb-6 flex items-center">
              <User className="h-5 w-5 mr-2 text-gray-400" /> {book.author}
            </p>
            <p className="text-gray-600 leading-relaxed mb-8 flex-1">
              {book.description || 'No description available for this book.'}
            </p>
            <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-6">
              <div className="flex items-center text-sm text-gray-600">
                <Hash className="h-4 w-4 mr-2 text-gray-400" /> ISBN: {book.isbn}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="h-4 w-4 mr-2 text-gray-400" /> Year: {book.publishedYear || 'N/A'}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Layers className="h-4 w-4 mr-2 text-gray-400" /> Copies: {book.availableCopies} / {book.totalCopies}
              </div>
            </div>
            <button 
              onClick={handleAddToList}
              disabled={isAlreadyAdded}
              className={`mt-8 w-full py-3 rounded-lg font-bold transition-all shadow-md flex items-center justify-center gap-2
                ${isAlreadyAdded ? 'bg-green-50 text-green-700 border border-green-200 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
            >
              {isAlreadyAdded ? <><CheckCircle className="h-5 w-5" /> Already in Reading List</> : <><PlusCircle className="h-5 w-5" /> Add to Reading List</>}
            </button>
          </div>
        </div>

        {/* Advanced Feature: Reviews Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 p-8 md:p-12">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-6 border-b pb-4">Reviews & Ratings</h2>
          
          <div className="space-y-6 mb-8">
            {book.reviews?.length === 0 ? (
              <p className="text-gray-500 italic">No reviews yet. Be the first to review this book!</p>
            ) : (
              book.reviews?.map(review => (
                <div key={review.id} className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-bold text-gray-900">{review.user?.name || 'Anonymous'}</span>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))
            )}
          </div>

          {user && (
            <form onSubmit={handleReviewSubmit} className="bg-blue-50 p-6 rounded-xl border border-blue-100">
              <h3 className="font-bold text-gray-900 mb-4">Leave a Review</h3>
              {reviewError && <p className="text-red-500 mb-2 text-sm">{reviewError}</p>}
              <div className="flex items-center gap-4 mb-4">
                <label className="font-medium text-sm text-gray-700">Rating:</label>
                <select 
                  value={reviewForm.rating} 
                  onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                  className="p-2 rounded border border-gray-300"
                >
                  <option value="5">5 Stars - Excellent</option>
                  <option value="4">4 Stars - Good</option>
                  <option value="3">3 Stars - Average</option>
                  <option value="2">2 Stars - Poor</option>
                  <option value="1">1 Star - Terrible</option>
                </select>
              </div>
              <textarea
                placeholder="What did you think of the book?"
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg mb-4"
                rows="3"
              />
              <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700">
                Submit Review
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}