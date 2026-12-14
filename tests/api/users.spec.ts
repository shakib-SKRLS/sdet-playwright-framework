import { test, expect } from '../../fixtures/test-fixtures';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

test.describe('API: /users', () => {
  test('GET /users returns users with required fields and valid emails @smoke', async ({ apiClient }) => {
    const response = await apiClient.get('/users');

    expect(response.status()).toBe(200);
    const users = await response.json();
    expect(Array.isArray(users)).toBe(true);
    expect(users.length).toBeGreaterThan(0);

    for (const user of users) {
      expect(user.id).toEqual(expect.any(Number));
      expect(user.name).toBeTruthy();
      expect(user.username).toBeTruthy();
      expect(user.email).toMatch(EMAIL_PATTERN);
      expect(user.address.city).toBeTruthy();
      expect(user.company.name).toBeTruthy();
    }
  });

  test('GET /users/1 returns a single user', async ({ apiClient }) => {
    const response = await apiClient.get('/users/1');

    expect(response.status()).toBe(200);
    const user = await response.json();
    expect(user.id).toBe(1);
    expect(user.name).toBeTruthy();
    expect(user.email).toMatch(EMAIL_PATTERN);
  });

  test('GET /users/9999 returns 404 for a user that does not exist', async ({ apiClient }) => {
    const response = await apiClient.get('/users/9999');

    expect(response.status()).toBe(404);
  });
});
