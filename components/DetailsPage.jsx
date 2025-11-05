'use client';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { getMovieDetails } from '../stores/slices/detailsSlice';

export default function DetailsPage({ id }) {
  const dispatch = useDispatch();
  const router = useRouter();
  const { movie, loading, error } = useSelector((state) => state.details);

  useEffect(() => {
    dispatch(getMovieDetails(id));
  }, [dispatch, id]);

  return (
    <div className="bg-[#181818] min-h-screen text-[#f5f5f5] font-sans p-6">
      <button
        onClick={() => router.back()}
        className="mb-6 px-4 py-2 rounded-md border-none bg-[#232323] text-white cursor-pointer"
      >
        Back
      </button>
      {loading && <p className="text-[#bbb]">Loading...</p>}
      {error && <p className="text-[#ff4d4f]">{error}</p>}
      {movie && (
        <div className="bg-[#232323] rounded-xl p-6 max-w-[400px] mx-auto shadow-md text-center border border-[#222]">
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/150/232323/fff?text=No+Image"
            }
            alt={movie.Title}
            className="w-[200px] rounded-lg mb-4 border border-[#222] mx-auto"
          />
          <h2 className="text-white mb-2">{movie.Title}</h2>
          <p className="text-[#bbb] m-0">
            {movie.Year} • {movie.Genre}
          </p>
          <p className="text-[#bbb] my-2">
            <b>Director:</b> {movie.Director}
          </p>
          <p className="text-[#bbb] my-2">
            <b>Runtime:</b> {movie.Runtime}
          </p>
          <p className="text-[#bbb] my-2">
            <b>Rating:</b> {movie.imdbRating}
          </p>
          <p className="text-[#ccc] mt-4">{movie.Plot}</p>
        </div>
      )}
    </div>
  );
}
