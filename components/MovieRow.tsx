'use client'
import { Movie } from '../types/movie'
import MovieCard from './MovieCard'

export default function MovieRow({movies,categoryTitle}:{movies:Movie[],categoryTitle:string}){
 return (
  <div className="p-6">
    <h2 className="text-xl font-semibold mb-3">{categoryTitle}</h2>
    <div className="flex gap-4 overflow-x-auto">
      {movies.map(m => <MovieCard key={m.imdbID} movie={m} />)}
    </div>
  </div>
 )
}