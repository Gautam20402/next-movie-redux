'use client';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { getMovies } from '../stores/slices/movieSlice';

export default function HomePage() {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();
  const { list, loading, error } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(getMovies(query));
  }, [dispatch]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) dispatch(getMovies(query));
  };

  return (
    <div className="bg-[#181818] min-h-screen text-[#f5f5f5] font-sans p-6">
      <div className="flex flex-col items-center mb-6">
        <h1 className="text-white mb-4 tracking-wide text-3xl font-bold">
          Movie Explorer
        </h1>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movies..."
            className="p-2.5 rounded-md border border-[#333] bg-[#232323] text-[#f5f5f5] text-base w-52 outline-none"
          />
          <button className="px-4 py-2.5 rounded-md border-none bg-white text-[#181818] font-medium text-base cursor-pointer">
            Search
          </button>
        </form>
      </div>
      {loading && <p className="text-[#bbb]">Loading...</p>}
      {error && <p className="text-[#ff4d4f]">{error}</p>}
      <div className="flex flex-wrap gap-5 justify-center">
        {list.map((m) => (
          <div
            key={m.imdbID}
            className="bg-[#232323] rounded-xl w-[170px] shadow-md p-3 text-center cursor-pointer border border-[#222]"
            onClick={() => router.push(`/movie/${m.imdbID}`)}
          >
            <img
              src={
                m.Poster !== "N/A"
                  ? m.Poster
                  : "https://via.placeholder.com/150/232323/fff?text=No+Image"
              }
              alt={m.Title}
              className="w-full rounded-md h-[230px] object-cover bg-[#181818] border border-[#222]"
            />
            <div className="mt-2.5">
              <div className="font-semibold text-[15px] text-white">
                {m.Title}
              </div>
              <div className="text-[#bbb] text-sm">{m.Year}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
