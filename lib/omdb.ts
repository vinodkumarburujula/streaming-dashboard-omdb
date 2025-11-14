export async function omdbFetch(query:string){
 const key = process.env.OMDB_API_KEY;
 const url = `https://www.omdbapi.com/?apikey=${key}&s=${query}`;
 const res = await fetch(url,{cache:'no-store'});
 const data = await res.json();
 return data.Search || [];
}
export async function omdbFetchById(id:string){
 const key = process.env.OMDB_API_KEY;
 const url = `https://www.omdbapi.com/?apikey=${key}&i=${id}&plot=full`;
 const res = await fetch(url,{cache:'no-store'});
 return res.json();
}
