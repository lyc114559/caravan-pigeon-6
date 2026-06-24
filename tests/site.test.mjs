import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const htmlUrl = new URL('../index.html', import.meta.url);

test('site entry contains the interactive caravan and pigeon lesson', async () => {
  const html = await readFile(htmlUrl, 'utf8');

  assert.match(html, /<meta\s+charset=["']utf-8["']/i);
  assert.match(html, /<title>[^<]*商队[^<]*信鸽[^<]*<\/title>/);
  assert.match(html, /<canvas\b[^>]*id=["']scene["']/i);
  assert.match(html, /id=["']playBtn["']/);
  assert.match(html, /id=["']resetBtn["']/);
  assert.match(html, /data-speed=["']0\.5["']/);
  assert.match(html, /data-speed=["']4["']/);
  assert.match(html, /type=["']range["']/i);
  assert.match(html, /@media\s*\(max-width:\s*760px\)/);
});
