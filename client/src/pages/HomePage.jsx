import { useState, useEffect } from 'react';
import { Library } from 'lucide-react';
import api from '../api/axios';
import SearchBar from '../components/SearchBar';
import BookGrid from '../components/BookGrid';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [sort, setSort] = useState('');
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    api.get('/genres').then(res => setGenres(res.data)).catch(console.error);
  }, []);

  return (
    <div className="min-h-screen pb-20">
      <header className="bg-white border-b border-gray-200 pt-10 pb-8 px-4 sm:px-6 lg:px-8 mb-10 shadow-sm">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center items-center gap-3 mb-4">
            <Library className="h-10 w-10 text-blue-600" />
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">PLP Library</h1>
          </div>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto mb-8">
            Discover your next great read from our expansive collection.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <SearchBar onSearch={setSearch} />
            
            <select 
              value={genreId} 
              onChange={(e) => setGenreId(e.target.value)}
              className="block w-full sm:w-48 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg border bg-white shadow-sm"
            >
              <option value="">All Genres</option>
              {genres.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
            </select>

            <select 
              value={sort} 
              onChange={(e) => setSort(e.target.value)}
              className="block w-full sm:w-48 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg border bg-white shadow-sm"
            >
              <option value="">Sort By</option>
              <option value="title">Title (A-Z)</option>
              <option value="author">Author (A-Z)</option>
            </select>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BookGrid search={search} genreId={genreId} sort={sort} />
      </main>
    </div>
  );
}