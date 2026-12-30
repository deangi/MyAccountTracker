import test from 'node:test';
import assert from 'node:assert/strict';
import { createSyncRunner } from '../src/services/syncRunner.js';

test('edits queued during a send are picked up in one follow-up pass', async () => {
  const queue = ['first'];
  const sent = [];
  let passes = 0;
  let release;
  const sending = new Promise((resolve) => { release = resolve; });
  const run = createSyncRunner(async () => {
    passes++;
    const batch = queue.splice(0);
    await sending;
    sent.push(...batch);
  });
  const done = run();
  for (const edit of ['second', 'third']) {
    queue.push(edit);
    void run();
  }
  assert.equal(passes, 1);
  release();
  await done;
  assert.deepEqual(sent, ['first', 'second', 'third']);
  assert.equal(passes, 2);
});
