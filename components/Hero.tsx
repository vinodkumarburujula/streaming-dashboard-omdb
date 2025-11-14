import Image from 'next/image'
import { Movie } from '../types/movie'

export default function Hero({movie}:{movie:Movie}){
 if(!movie) return null;
 return (
  <section className="relative h-[60vh]">
    <Image src={movie.Poster} alt={movie.Title} fill priority style={{objectFit:'cover'}} />
    <div className="absolute inset-0 bg-gradient-to-t from-black" />
    <div className="absolute bottom-10 left-10">
       <h1 className="text-4xl font-bold">{movie.Title}</h1>
       <p className="text-sm">{movie.Year}</p>
    </div>
  </section>
 )
}