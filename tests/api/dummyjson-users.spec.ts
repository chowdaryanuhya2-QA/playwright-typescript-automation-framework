import { test, expect } from '@playwright/test';
import { ApiClient } from '@api/apiClient';

test.describe('DummyJSON users API', () => {
  let api: ApiClient;

  test.beforeEach(async ({ request }) => {
    api = new ApiClient(request);
  });

  test('GET /users returns a paginated list with expected schema', async () => {
    const response = await api.get('/users', { limit: 5 });
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('total');
    expect(Array.isArray(body.users)).toBe(true);
    expect(body.users.length).toBe(5);

    for (const user of body.users) {
      expect(user).toEqual(
        expect.objectContaining({
          id: expect.any(Number),
          email: expect.stringMatching(/@/),
          firstName: expect.any(String),
          lastName: expect.any(String),
        }),
      );
    }
  });

  test('GET /users/{id} returns a single user', async () => {
    const response = await api.get('/users/1');
    expect(response.status()).toBe(200);

    const user = await response.json();
    expect(user.id).toBe(1);
    expect(user).toHaveProperty('email');
  });

  test('GET /users/{id} for a non-existent id returns 404', async () => {
    const response = await api.get('/users/9999');
    expect(response.status()).toBe(404);

    const body = await response.json();
    expect(body.message).toContain("id '9999' not found");
  });

  test('POST /users/add creates a user and echoes the payload', async () => {
    const payload = { firstName: 'Anuhya', lastName: 'T', age: 25 };
    const response = await api.post('/users/add', payload);

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        firstName: payload.firstName,
        lastName: payload.lastName,
        age: payload.age,
      }),
    );
  });

  test('PUT /users/{id} updates a user and merges fields', async () => {
    const response = await api.put('/users/1', { firstName: 'Updated' });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.firstName).toBe('Updated');
  });

  test('DELETE /users/{id} removes a user', async () => {
    const response = await api.delete('/users/1');

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.isDeleted).toBe(true);
  });
});
