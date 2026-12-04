import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  BookOpen, 
  User, 
  Hash, 
  Calendar, 
  Layers,
  PlusCircle,
  CheckCircle
} from 'lucide-react';
import api from '../api/axios';
import { useReadingList } from '../context/ReadingListContext';

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Bring in the Reading List Context
  const { readingList, dispatch } = useReadingList();

  useEffect(() => {
    setLoading(true);
    api.get(`/books/${id}`)
      .then(res => setBook(res.data))
      .catch(() => setError('Book not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  // Check if this book is already in the reading list
  const isAlreadyAdded = book && readingList.some((b) => b.id === book.id);

  const handleAddToList = () => {
    if (!isAlreadyAdded) {
      dispatch({ type: 'ADD_BOOK', payload: book });
    }
  };

  if (loading) return <div className="text-center py-20 text-xl font-semibold text-gray-600">Loading details...</div>;
  if (error) return <div className="text-center py-20 text-red-500 font-bold">{error}</div>;
  if (!book) return null;

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8 font-medium transition-colors">
          <ArrowLeft className="h-5 w-5 mr-2" /> Back to Catalog
        </Link>
        
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col md:flex-row">
          {/* Cover Image Section */}
          <div className="md:w-1/3 bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center p-10 min-h-[300px]">
            {book.coverUrl ? (
               <img src={book.coverUrl} alt={book.title} className="w-full rounded-lg shadow-2xl" />
            ) : (
               <BookOpen className="h-32 w-32 text-white/40" />
            )}
          </div>
          
          {/* Details Section */}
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

            {/* Metadata Grid */}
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

            {/* Add to Reading List Button */}
            <button 
              onClick={handleAddToList}
              disabled={isAlreadyAdded}
              className={`mt-8 w-full py-3 rounded-lg font-bold transition-all shadow-md flex items-center justify-center gap-2
                ${isAlreadyAdded 
                  ? 'bg-green-50 text-green-700 border border-green-200 cursor-not-allowed' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'}`}
            >
              {isAlreadyAdded ? (
                <>
                  <CheckCircle className="h-5 w-5" /> Already in Reading List
                </>
              ) : (
                <>
                  <PlusCircle className="h-5 w-5" /> Add to Reading List
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}