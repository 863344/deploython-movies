import fs from 'node:fs/promises';
const filename = new URL('../src/app/movies.json', import.meta.url);
const movies = JSON.parse(await fs.readFile(filename, 'utf8'));
const results = [];
for (let offset = 0; offset < movies.length; offset += 5) {
  await Promise.all(movies.slice(offset, offset + 5).map(async movie => {
    try {
      const response = await fetch(`https://v3.sg.media-imdb.com/suggestion/x/${movie.imdbId}.json`);
      const data = await response.json();
      const match = data.d.find(item => item.id === movie.imdbId);
      if (!match?.i?.imageUrl) throw new Error('No matching poster');
      movie.image = match.i.imageUrl.replace('._V1_.jpg', '._V1_QL75_UX500_.jpg');
      const poster = await fetch(movie.image, { method: 'HEAD' });
      if (!poster.ok) throw new Error(`Poster HTTP ${poster.status}`);
      const video = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent('https://www.youtube.com/watch?v=' + movie.trailer)}&format=json`);
      const metadata = video.ok ? await video.json() : null;
      results.push({ title: movie.title, poster: poster.status, trailer: video.status, videoTitle: metadata?.title, channel: metadata?.author_name });
    } catch (error) { results.push({title: movie.title,error: error.message}); }
  }));
}
await fs.writeFile(filename, JSON.stringify(movies, null, 2) + '\n');
await fs.mkdir(new URL('../design-previews/', import.meta.url), {recursive:true});
await fs.writeFile(new URL('../design-previews/catalog-verification.json', import.meta.url), JSON.stringify(results,null,2));
console.log(JSON.stringify(results,null,2));
