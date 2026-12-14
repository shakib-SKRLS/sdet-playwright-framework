import { APIRequestContext, APIResponse } from '@playwright/test';

/**
 * Thin typed wrapper over Playwright's APIRequestContext.
 * Keeps HTTP verbs and JSON handling in one place so API specs
 * read as intent ("create a post") instead of plumbing.
 */
export class ApiClient {
  private readonly request: APIRequestContext;
  private readonly baseUrl: string;

  constructor(request: APIRequestContext, baseUrl: string) {
    this.request = request;
    this.baseUrl = baseUrl.replace(/\/$/, '');
  }

  private url(path: string): string {
    return `${this.baseUrl}${path.startsWith('/') ? path : `/${path}`}`;
  }

  async get(path: string): Promise<APIResponse> {
    return this.request.get(this.url(path));
  }

  async post(path: string, data: unknown): Promise<APIResponse> {
    return this.request.post(this.url(path), { data });
  }

  async put(path: string, data: unknown): Promise<APIResponse> {
    return this.request.put(this.url(path), { data });
  }

  async patch(path: string, data: unknown): Promise<APIResponse> {
    return this.request.patch(this.url(path), { data });
  }

  async delete(path: string): Promise<APIResponse> {
    return this.request.delete(this.url(path));
  }
}
