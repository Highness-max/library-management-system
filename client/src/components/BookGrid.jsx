import { useState, useEffect } from 'react';
import api from '../api/axios';
import BookCard from './BookCard';
import SkeletonCard from './SkeletonCard';

export default function BookGrid({ search, genreId, sort }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ lastPage: 1 });

  useEffect(() => {
    setPage(1); // Reset to page 1 when filters change
  }, [search, genreId, sort]);

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);
      try {
        let url = `/books?page=${page}&limit=8`;
        if (search) url += `&search=${search}`;
        if (genreId) url += `&genreId=${genreId}`;
        
        const res = await api.get(url);
        
        let fetchedBooks = res.data.data;
        if (sort === 'title') fetchedBooks.sort((a, b) => a.title.localeCompare(b.title));
        if (sort === 'author') fetchedBooks.sort((a, b) => a.author.localeCompare(b.author));

        setBooks(fetchedBooks);
        setMeta(res.data.meta);
      } catch (err) {
        setError('Failed to load books. Please ensure the backend is running.');
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => fetchBooks(), 300);
    return () => clearTimeout(timer);
  }, [search, genreId, sort, page]);

  if (error) return <div className="text-center p-10 text-red-500 font-semibold bg-red-50 rounded-xl">{error}</div>;

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading ? (
          Array(8).fill(0).map((_, i) => <SkeletonCard key={i} />)
        ) : books.length === 0 ? (
          <div className="col-span-full text-center py-20 text-gray-500">
            No books found matching your criteria.
          </div>
        ) : (
          books.map((book) => <BookCard key={book.id} book={book} />)
        )}
      </div>

      {!loading && books.length > 0 && (
        <div className="flex justify-center items-center mt-12 gap-4">
          <button 
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium disabled:opacity-50 hover:bg-gray-50 transition-colors shadow-sm"
          >
            Previous
          </button>
          <span className="text-sm text-gray-600 font-medium">Page {page} of {meta.lastPage || 1}</span>
          <button 
            disabled={page >= (meta.lastPage || 1)}
            onClick={() => setPage(p => p + 1)}
            className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium disabled:opacity-50 hover:bg-gray-50 transition-colors shadow-sm"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}