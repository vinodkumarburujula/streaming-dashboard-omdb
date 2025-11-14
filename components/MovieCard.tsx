'use client'
import Link from 'next/link'
import Image from 'next/image'
import { Movie } from '../types/movie'

export default function MovieCard({movie}:{movie:Movie}){
 return (
  <Link href={`/movie/${movie.imdbID}`}>
    <div className="w-[150px]">
      <div className="relative h-[220px] overflow-hidden rounded">
        <Image src={movie.Poster} alt={movie.Title} fill style={{objectFit:'cover'}} />
      </div>
      <p className="mt-2 text-sm">{movie.Title}</p>
    </div>
  </Link>
 )
}