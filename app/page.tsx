import { omdbFetch } from '../lib/omdb'
import Hero from '../components/Hero'
import MovieRow from '../components/MovieRow'

export default async function Home(){
 const trending = await omdbFetch('Avengers');
 const popular = await omdbFetch('Batman');
 const top = await omdbFetch('Spider');

 return (
  <div>
    <Hero movie={trending[0]} />
    <div className="max-w-6xl mx-auto">
      <MovieRow movies={trending} categoryTitle="Trending Now" />
      <MovieRow movies={popular} categoryTitle="Popular Movies" />
      <MovieRow movies={top} categoryTitle="Top Rated" />
    </div>
  </div>
 )
}