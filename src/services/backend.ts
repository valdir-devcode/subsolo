const BACKEND_URL = process.env.BACKEND_URL || "http://127.0.0.1:7000";

export async function backendFetch(path: string, options: RequestInit = {}) {
  const url = `${BACKEND_URL}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
  
  const data = await res.json().catch(() => ({}));
  console.log(`[backend] ${options.method ?? 'GET'} ${path} -> ${res.status}`);
  return { ok: res.ok, status: res.status, data };
}
