import { Link } from 'react-router-dom';
import { Trash2, BookOpen } from 'lucide-react';
import { useReadingList } from '../context/ReadingListContext';

export default function ReadingListPage() {
  const { readingList, dispatch } = useReadingList();

  if (readingList.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your reading list is empty</h2>
        <p className="text-gray-500 mb-6">Browse the catalog and add books you want to read.</p>
        <Link to="/" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">Browse Books</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="flex justify-between items-end mb-8 border-b pb-4">
        <h1 className="text-3xl font-extrabold text-gray-900">My Reading List</h1>
        <button onClick={() => dispatch({ type: 'CLEAR_LIST' })} className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors">
          Clear All
        </button>
      </div>
      
      <div className="space-y-4">
        {readingList.map((book) => (
          <div key={book.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-16 w-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center flex-shrink-0">
                <BookOpen className="h-6 w-6 text-white/50" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{book.title}</h3>
                <p className="text-sm text-gray-500">{book.author}</p>
              </div>
            </div>
            <button onClick={() => dispatch({ type: 'REMOVE_BOOK', payload: book.id })} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}