import { TIMEOUT_MS } from "#config/constants.ts";

export async function serviceRequest<T>(
  url: string,
  options: RequestInit = {}
): Promise<{ ok: boolean; data?: T; error?: string; status: number }> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    clearTimeout(timeoutId);

    let data: T | undefined;
    const contentType = response.headers.get('content-type');
    
    if (contentType?.includes('application/json')) {
      data = (await response.json()) as T;
    }

    return {
      ok: response.ok,
      data,
      status: response.status,
    };
  } catch (error) {
    clearTimeout(timeoutId);

    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        return { ok: false, error: 'Service timeout', status: 504 };
      }
      return { ok: false, error: error.message, status: 500 };
    }

    return { ok: false, error: 'Unknown error', status: 500 };
  }
}