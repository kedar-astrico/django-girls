import { Post } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function parseError(res: Response): Promise<string> {
  try {
    const body = await res.json();
    return body.error ?? `Request failed with status ${res.status}`;
  } catch {
    return `Request failed with status ${res.status}`;
  }
}

export async function getPosts(): Promise<Post[]> {
  const res = await fetch(`${API_URL}/post/`, { cache: "no-store" });
  if (!res.ok) throw new ApiError(await parseError(res), res.status);
  const data = await res.json();
  return data.posts;
}

export async function getPost(id: string): Promise<Post | null> {
  const res = await fetch(`${API_URL}/post/${id}/`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new ApiError(await parseError(res), res.status);
  const data = await res.json();
  return data.post;
}

export async function createPost(input: {
  title: string;
  text: string;
  published_at?: string;
}): Promise<Post> {
  const res = await fetch(`${API_URL}/post/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new ApiError(await parseError(res), res.status);
  const data = await res.json();
  return data.post;
}
