import { type APIRequestContext, expect } from '@playwright/test';

export interface ApiResponse<T = unknown> {
  status: number;
  data: T;
}

export class ApiClient {
  private request: APIRequestContext;
  private baseURL: string;

  constructor(request: APIRequestContext, baseURL?: string) {
    this.request = request;
    this.baseURL = baseURL ?? process.env.API_BASE_URL ?? 'https://opencart.ngoc.ez4.dev';
  }

  async get<T = unknown>(path: string, params?: Record<string, string>): Promise<ApiResponse<T>> {
    const url = new URL(path, this.baseURL);
    if (params) {
      Object.entries(params).forEach(([key, val]) => url.searchParams.set(key, val));
    }

    const response = await this.request.get(url.toString());
    const data = await response.json().catch(() => null);

    return { status: response.status(), data };
  }

  async post<T = unknown>(path: string, body: Record<string, unknown>): Promise<ApiResponse<T>> {
    const response = await this.request.post(`${this.baseURL}${path}`, {
      data: body,
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await response.json().catch(() => null);

    return { status: response.status(), data };
  }

  async assertStatus(response: ApiResponse, expectedStatus: number) {
    expect(response.status).toBe(expectedStatus);
  }
}
