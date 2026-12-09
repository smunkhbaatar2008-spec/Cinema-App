import { cache } from "react";
import { hallIds, SHOWTIMES } from "../constants/halls";

export type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date?: string;
  overview?: string;
  genre_ids: number[];
};


export type Credits = { cast: { id: number; name: string }[] };

export const requestMovieData = async <T>(path: string): Promise<T> => {
  try {
    const apiKey = process.env.TMDB_API_KEY;
    const response = await fetch(`https://api.themoviedb.org/3/movie/${path}?api_key=${apiKey}`, { next: { revalidate: 3600 } });
    if (!response.ok) {
      throw new Error(`TMDB request failed: ${response.status}`);
    }
    const result = await response.json();
    return result;
  } catch (error) {
    throw error;
  }
};

const getSlot = (index: number) => ({
  hall: hallIds[index % hallIds.length],
  time: SHOWTIMES[Math.floor(index / hallIds.length)],
});

export const getNowPlayingMovies = cache(async () => {
  const movies = await requestMovieData<{ results: Movie[] }>("now_playing");
  return movies.results.map((movie, index) => ({ ...movie, ...getSlot(index) }));
});

export type MovieDetail = Omit<Movie, "genre_ids"> & {
  runtime?: number;
  genres?: { id: number; name: string }[];
  tagline?: string;
};

export const getMovieById = cache(async (id: string) => {
  return requestMovieData<MovieDetail>(id);
});
