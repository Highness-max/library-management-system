import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export default function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="group flex flex-col h-full">
      <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 h-full flex flex-col">
        <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
          {book.coverUrl ? (
            <img src={book.coverUrl} alt={book.title} className="h-full object-cover rounded shadow-md" />
          ) : (
            <BookOpen className="h-16 w-16 text-white/50 group-hover:scale-110 transition-transform duration-300" />
          )}
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">
            {book.genre?.name || 'Uncategorized'}
          </span>
          <h3 className="text-lg font-bold text-gray-900 leading-tight mb-1 group-hover:text-blue-600 transition-colors">
            {book.title}
          </h3>
          <p className="text-sm text-gray-500 mb-4">{book.author}</p>
          
          <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between items-center">
            <span className="text-xs font-medium text-gray-500">
              {book.availableCopies} of {book.totalCopies} available
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}