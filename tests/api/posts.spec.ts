import { test, expect } from '../../fixtures/test-fixtures';

/**
 * API tests against JSONPlaceholder (https://jsonplaceholder.typicode.com),
 * a public fake REST API. Writes are simulated by the service:
 * it echoes the payload back without persisting it.
 */
test.describe('API: /posts', () => {
  test('GET /posts returns 100 posts with the expected fields @smoke', async ({ apiClient }) => {
    const response = await apiClient.get('/posts');

    expect(response.status()).toBe(200);
    const posts = await response.json();
    expect(Array.isArray(posts)).toBe(true);
    expect(posts).toHaveLength(100);
    for (const post of posts) {
      expect(post).toEqual(
        expect.objectContaining({
          userId: expect.any(Number),
          id: expect.any(Number),
          title: expect.any(String),
          body: expect.any(String),
        }),
      );
    }
  });

  test('GET /posts/1 returns the first post', async ({ apiClient }) => {
    const response = await apiClient.get('/posts/1');

    expect(response.status()).toBe(200);
    const post = await response.json();
    expect(post.id).toBe(1);
    expect(post.userId).toBe(1);
    expect(post.title).toBeTruthy();
    expect(post.body).toBeTruthy();
  });

  test('POST /posts creates a post and echoes the body with 201', async ({ apiClient }) => {
    const payload = { title: 'SDET portfolio', body: 'Playwright API test', userId: 1 };

    const response = await apiClient.post('/posts', payload);

    expect(response.status()).toBe(201);
    const created = await response.json();
    expect(created).toEqual(expect.objectContaining(payload));
    expect(created.id).toBeTruthy();
  });

  test('PUT /posts/1 replaces the post', async ({ apiClient }) => {
    const payload = { id: 1, title: 'Updated title', body: 'Updated body', userId: 1 };

    const response = await apiClient.put('/posts/1', payload);

    expect(response.status()).toBe(200);
    const updated = await response.json();
    expect(updated).toEqual(expect.objectContaining(payload));
  });

  test('PATCH /posts/1 updates only the given field', async ({ apiClient }) => {
    const response = await apiClient.patch('/posts/1', { title: 'Patched title' });

    expect(response.status()).toBe(200);
    const patched = await response.json();
    expect(patched.id).toBe(1);
    expect(patched.title).toBe('Patched title');
    expect(patched.body).toBeTruthy();
  });

  test('DELETE /posts/1 succeeds', async ({ apiClient }) => {
    const response = await apiClient.delete('/posts/1');

    expect(response.status()).toBe(200);
  });

  test('GET /posts/9999 returns 404 for a post that does not exist', async ({ apiClient }) => {
    const response = await apiClient.get('/posts/9999');

    expect(response.status()).toBe(404);
  });

  test('GET /posts responds within an acceptable time', async ({ apiClient }) => {
    const start = Date.now();
    const response = await apiClient.get('/posts');
    const elapsedMs = Date.now() - start;

    expect(response.status()).toBe(200);
    // Generous threshold: this guards against pathological slowness,
    // it is not a performance benchmark.
    expect(elapsedMs).toBeLessThan(5_000);
  });
});
