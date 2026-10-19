import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const movies = JSON.parse(fs.readFileSync(new URL('../src/app/movies.json', import.meta.url), 'utf8'));
test('31 unique films have poster, IMDb, and direct YouTube destinations', () => {
  assert.equal(movies.length, 31);
  assert.equal(new Set(movies.map(movie => movie.id)).size, 31);
  assert.equal(new Set(movies.map(movie => movie.imdbId)).size, 31);
  for (const movie of movies) {
    assert.match(movie.imdbId, /^tt\d+$/);
    assert.match(movie.trailer, /^[A-Za-z0-9_-]{11}$/);
    assert.equal(new URL(movie.image).protocol, 'https:');
    assert.ok(movie.rating >= 8 && movie.rating <= 10);
  }
});
test('original watchlist identities remain stable after expanding the collection', () => {
  assert.deepEqual(movies.slice(0, 6).map(({id,title}) => [id,title]), [
    [1,'Dune: Part Two'], [2,'Oppenheimer'], [3,'Spider-Man: Across the Spider-Verse'],
    [4,'Interstellar'], [5,'The Dark Knight'], [6,'Inception'],
  ]);
});
