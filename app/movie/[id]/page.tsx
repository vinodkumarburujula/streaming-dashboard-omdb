import { omdbFetchById } from '../../../lib/omdb'
import Image from 'next/image'

export default async function MoviePage({params}:{params:{id:string}}){
 const movie = await omdbFetchById(params.id);

 return (
  <div className="max-w-4xl mx-auto p-6">
    <div className="flex gap-6">
      <div className="relative w-[300px] h-[420px]">
        <Image src={movie.Poster} alt={movie.Title} fill style={{objectFit:'cover'}} />
      </div>
      <div>
        <h1 className="text-3xl font-bold">{movie.Title}</h1>
        <p className="mt-4">{movie.Plot}</p>
        <p className="mt-4 text-sm">Released: {movie.Released}</p>
        <p className="mt-1 text-sm">IMDB Rating: {movie.imdbRating}</p>
      </div>
    </div>
  </div>
 )
}