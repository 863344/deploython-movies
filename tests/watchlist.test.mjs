import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseWatchlist, getSnapshot, saveWatchlist, subscribe } from '../src/app/watchlist.ts';

test('corrupt and incorrectly shaped saved data is safe', () => {
  for (const raw of ['{broken', 'null', '{}', '42', '"hello"']) assert.deepEqual(parseWatchlist(raw), []);
  assert.deepEqual(parseWatchlist('[1,1,"2",null,-2,2.5,3]'), [1,3]);
});

test('watchlist persists, notifies subscribers, and survives denied writes in memory', () => {
  const target = new EventTarget();
  let stored = '[1]';
  let blocked = false;
  globalThis.window = {
    localStorage: {
      getItem: () => stored,
      setItem: (_key, value) => { if (blocked) throw new Error('quota'); stored = value; },
    },
    addEventListener: target.addEventListener.bind(target),
    removeEventListener: target.removeEventListener.bind(target),
    dispatchEvent: target.dispatchEvent.bind(target),
  };
  let notifications = 0;
  const unsubscribe = subscribe(() => notifications++);
  assert.equal(saveWatchlist([1,2]), true);
  assert.deepEqual(parseWatchlist(getSnapshot()), [1,2]);
  blocked = true;
  assert.equal(saveWatchlist([3]), false);
  assert.deepEqual(parseWatchlist(getSnapshot()), [3]);
  assert.equal(notifications, 2);
  blocked = false;
  assert.equal(saveWatchlist([4]), true);
  assert.equal(stored, '[4]');
  const event = new Event('storage');
  Object.assign(event, { key: null, newValue: null });
  stored = null;
  target.dispatchEvent(event);
  assert.deepEqual(parseWatchlist(getSnapshot()), []);
  unsubscribe();
  delete globalThis.window;
});
