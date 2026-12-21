import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker.js';

const env = {
  ASSETS: {
    fetch: async () => new Response('asset', { status: 200 }),
  },
};

test('www.issuenumber.one redirects permanently to the apex host', async () => {
  const response = await worker.fetch(
    new Request(
      'https://www.issuenumber.one/issues/country/ireland?lang=ru&utm_source=test',
    ),
    env,
  );
  assert.equal(response.status, 301);
  assert.equal(
    response.headers.get('location'),
    'https://issuenumber.one/issues/country/ireland?lang=ru&utm_source=test',
  );
});

test('apex host is not redirected', async () => {
  const response = await worker.fetch(
    new Request('https://issuenumber.one/for-work/'),
    env,
  );
  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'asset');
});
