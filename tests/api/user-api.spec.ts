import { test, expect } from '../../fixtures/test-fixtures';

test.describe('OpenCart API', () => {
  test('should return 200 for homepage', async ({ apiClient }) => {
    const response = await apiClient.get('/', {});
    expect(response.status).toBe(200);
  });

  test('should return product data for MacBook', async ({ apiClient }) => {
    const response = await apiClient.get('/index.php', {
      route: 'product/product',
      language: 'en-gb',
      product_id: '43',
    });
    expect(response.status).toBe(200);
  });

  test('should return 200 for product category page', async ({ apiClient }) => {
    const response = await apiClient.get('/index.php', {
      route: 'product/category',
      language: 'en-gb',
      path: '20',
    });
    expect(response.status).toBe(200);
  });
});
