const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") ||
  "http://localhost:3000/api/v1";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function apiFetch<T = unknown>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${API_BASE_URL}${normalizedPath}`;

  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const rawText = await res.text();
  let data: { message?: string | string[] } | null = null;

  if (rawText) {
    try {
      data = JSON.parse(rawText) as { message?: string | string[] };
    } catch {
      data = null;
    }
  }

  if (!res.ok) {
    const message = Array.isArray(data?.message)
      ? data.message[0]
      : data?.message || rawText || "Something went wrong. Please try again.";
    throw new ApiError(message, res.status);
  }

  return (data ?? (rawText as unknown)) as T;
}